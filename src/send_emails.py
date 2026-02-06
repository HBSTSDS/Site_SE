import smtplib
import pandas as pd
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import time
import os
import json
import argparse
import hashlib
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

# --- CONFIGURAÇÕES ---
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 465
EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

# URL base para rastreamento (altere conforme seu servidor)
TRACKING_BASE_URL = "http://localhost:5173/api/track"

# Arquivo padrão de contatos
DEFAULT_CONTACTS_FILE = "emails_frequentes.csv"
TEMPLATE_FILE = "email_template.html"
BLACKLIST_FILE = "blacklist.csv"

# Pasta para salvar estatísticas
STATS_DIR = "campaign_stats"
os.makedirs(STATS_DIR, exist_ok=True)

def generate_email_id(email, campaign_id):
    """Gera ID único para cada email baseado no email + campaign_id"""
    return hashlib.md5(f"{email}_{campaign_id}".encode()).hexdigest()[:12]

def add_tracking_pixel(html_content, campaign_id, email_id):
    """Adiciona pixel invisível de rastreamento de abertura no HTML"""
    pixel = f'<img src="{TRACKING_BASE_URL}/open/{campaign_id}/{email_id}" width="1" height="1" style="display:none;" />'
    
    # Tenta inserir antes do </body>, se não existir, adiciona no final
    if '</body>' in html_content:
        html_content = html_content.replace('</body>', f'{pixel}</body>')
    else:
        html_content += pixel
    
    return html_content

def make_links_trackable(html_content, campaign_id, email_id):
    """Converte links HTTP/HTTPS em links rastreados"""
    import re
    
    # Padrão para encontrar links href="..."
    pattern = r'href=["\']([^"\']+)["\']'
    
    def replace_link(match):
        original_url = match.group(1)
        
        # Ignora links internos (#), mailto:, tel:, javascript:
        if original_url.startswith(('#', 'mailto:', 'tel:', 'javascript:')):
            return match.group(0)
        
        # Cria URL rastreada
        tracked_url = f'{TRACKING_BASE_URL}/click/{campaign_id}/{email_id}?url={original_url}'
        return f'href="{tracked_url}"'
    
    return re.sub(pattern, replace_link, html_content)

def save_campaign_stats(campaign_id, campaign_name, email_list):
    """Salva estatísticas da campanha em JSON"""
    stats_file = os.path.join(STATS_DIR, f"{campaign_id}.json")
    
    stats = {
        "campaign_id": campaign_id,
        "campaign_name": campaign_name,
        "created_at": datetime.now().isoformat(),
        "emails": []
    }
    
    for email_data in email_list:
        stats["emails"].append({
            "email": email_data['email'],
            "email_id": email_data['email_id'],
            "name": email_data['name'],
            "sent_at": datetime.now().isoformat(),
            "status": "sent",
            "opened": False,
            "clicked": False
        })
    
    with open(stats_file, 'w', encoding='utf-8') as f:
        json.dump(stats, f, indent=2, ensure_ascii=False)
    
    print(f"\n✓ Estatísticas salvas: {stats_file}")
    return stats_file

def send_bulk_emails(campaign_id=None, campaign_name="Campanha", contacts_file=None, subject=None):
    """
    Envia emails em massa com rastreamento
    
    Args:
        campaign_id: ID único da campanha (obrigatório para rastreamento)
        campaign_name: Nome da campanha
        contacts_file: Arquivo CSV com contatos
        subject: Assunto do email
    """
    
    # Define valores padrão
    if not contacts_file:
        contacts_file = DEFAULT_CONTACTS_FILE
    
    if not subject:
        subject = campaign_name
    
    # Gera campaign_id se não fornecido
    if not campaign_id:
        campaign_id = f"camp_{int(time.time())}"
        print(f"⚠ Campaign ID não fornecido. Usando: {campaign_id}")
    
    # 1. Carregar Template
    try:
        with open(TEMPLATE_FILE, 'r', encoding='utf-8') as f:
            template_content = f.read()
    except FileNotFoundError:
        print(f"❌ Erro: Arquivo {TEMPLATE_FILE} não encontrado.")
        return

    # 2. Carregar Lista Negra
    blacklist = set()
    if os.path.exists(BLACKLIST_FILE):
        try:
            df_black = pd.read_csv(BLACKLIST_FILE, header=None)
            blacklist = set(df_black[0].str.strip().str.lower().tolist())
            print(f"📋 Blacklist carregada: {len(blacklist)} contatos serão ignorados.")
        except Exception as e:
            print(f"⚠ Aviso: Não foi possível ler a blacklist: {e}")

    # 3. Carregar Contatos
    try:
        if contacts_file.endswith('.xlsx'):
            df = pd.read_excel(contacts_file)
        else:
            try:
                df = pd.read_csv(contacts_file, sep=';', encoding='utf-8')
                if len(df.columns) <= 1:
                    df = pd.read_csv(contacts_file, sep=',', encoding='utf-8')
            except:
                df = pd.read_csv(contacts_file, encoding='latin1', sep=';')
        
        # Filtro de Blacklist
        if blacklist:
            initial_count = len(df)
            df = df[~df['Email'].str.lower().str.strip().isin(blacklist)]
            removed = initial_count - len(df)
            if removed > 0:
                print(f"🔍 Filtro aplicado: {removed} contatos removidos da blacklist.")
                
    except Exception as e:
        print(f"❌ Erro ao ler arquivo de contatos: {e}")
        return

    # 4. Conectar ao Servidor SMTP
    try:
        server = smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT)
        server.login(EMAIL_USER, EMAIL_PASSWORD)
        print(f"✓ Conectado ao servidor {SMTP_SERVER}")
    except Exception as e:
        print(f"❌ Erro de conexão SMTP: {e}")
        return

    # 5. Preparar lista de emails para estatísticas
    email_list = []
    
    # 6. Loop de Envio
    count = 0
    total = len(df)
    
    print(f"\n📧 Iniciando envio de {total} emails para campanha: {campaign_name}\n")
    
    for index, row in df.iterrows():
        # Nome do destinatário
        if 'Nome' in df.columns and pd.notna(row['Nome']):
            nome_completo = str(row['Nome']).strip()
            nome = nome_completo.split(' ')[0] if ' ' in nome_completo else nome_completo
        else:
            nome = "Cliente"
            
        destinatario = str(row['Email']).strip() if 'Email' in row else str(row.iloc[0]).strip()
        
        if not destinatario or '@' not in destinatario:
            print(f"⊘ Pulando contato inválido: {destinatario}")
            continue

        # Gerar ID único para este email
        email_id = generate_email_id(destinatario, campaign_id)
        
        # Criar Mensagem
        msg = MIMEMultipart()
        msg['From'] = f"{campaign_name} <{EMAIL_USER}>"
        msg['To'] = destinatario
        msg['Subject'] = subject

        # Personalizar HTML
        corpo_html = template_content.replace("{{nome}}", nome)
        
        # Adicionar pixel de rastreamento
        corpo_html = add_tracking_pixel(corpo_html, campaign_id, email_id)
        
        # Tornar links rastreáveis
        corpo_html = make_links_trackable(corpo_html, campaign_id, email_id)
        
        msg.attach(MIMEText(corpo_html, 'html'))

        try:
            server.send_message(msg)
            count += 1
            
            # Adicionar à lista de estatísticas
            email_list.append({
                'email': destinatario,
                'email_id': email_id,
                'name': nome
            })
            
            print(f"✓ [{count}/{total}] {destinatario}")
            
            # Pausa para evitar bloqueio
            time.sleep(2)
            
        except Exception as e:
            print(f"✗ Falha ao enviar para {destinatario}: {e}")

    server.quit()
    
    # 7. Salvar estatísticas
    if email_list:
        save_campaign_stats(campaign_id, campaign_name, email_list)
    
    print(f"\n{'='*60}")
    print(f"✓ Disparo finalizado!")
    print(f"📊 {count} emails enviados com sucesso")
    print(f"🔖 Campaign ID: {campaign_id}")
    print(f"{'='*60}\n")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description='Envio de emails em massa com rastreamento')
    parser.add_argument('--campaign', help='ID da campanha (obrigatório para rastreamento)')
    parser.add_argument('--name', default='Campanha', help='Nome da campanha')
    parser.add_argument('--file', help='Arquivo CSV com contatos')
    parser.add_argument('--subject', help='Assunto do email')
    
    args = parser.parse_args()
    
    send_bulk_emails(
        campaign_id=args.campaign,
        campaign_name=args.name,
        contacts_file=args.file,
        subject=args.subject
    )
