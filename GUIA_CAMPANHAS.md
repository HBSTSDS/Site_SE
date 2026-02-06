# Guia de Uso - Sistema de Campanhas de Email

## 📋 Visão Geral

Este sistema permite criar e rastrear campanhas de email marketing com:
- ✅ Rastreamento de aberturas (pixel invisível)
- ✅ Rastreamento de cliques em links
- ✅ Estatísticas em tempo real
- ✅ Filtros de destinatários (Todos/Lojistas/Clientes/Aniversariantes)

---

## 🚀 Como Usar

### 1. Criar Campanha no Admin

1. Faça login como admin (ADM13 / 1234)
2. Vá em **Admin → Newsletter**
3. Clique no botão **"Criar Campanha"**
4. Preencha:
   - Nome da campanha
   - Assunto do email
   - Selecione os destinatários
5. Clique em **"Criar Campanha"**
6. Um arquivo CSV será baixado automaticamente

### 2. Enviar Emails com Python

Após criar a campanha, execute o script Python:

```bash
# Comando completo
python send_emails.py --campaign camp_1738777000 --name "Promoção Carnaval" --file campaign_camp_1738777000.csv --subject "Oferta Especial - Carnaval 2026"

# Forma simplificada (usa padrões)
python send_emails.py --campaign camp_1738777000 --file campaign_camp_1738777000.csv
```

**Argumentos:**
- `--campaign` : ID da campanha (obrigatório para rastreamento)
- `--name` : Nome da campanha (padrão: "Campanha")
- `--file` : Arquivo CSV com contatos (padrão: emails_frequentes.csv)
- `--subject` : Assunto do email (padrão: usa o nome da campanha)

### 3. Acompanhar Estatísticas

As estatísticas são salvas automaticamente em `campaign_stats/[campaign_id].json` e exibidas no dashboard de Newsletter.

---

## 📊 Como Funciona o Rastreamento

### Pixel de Abertura

Um pixel invisível 1x1 é inserido no email:
```html
<img src="http://localhost:5173/api/track/open/camp_123/abc456" width="1" height="1" style="display:none;" />
```

Quando o destinatário abre o email → pixel carrega → abertura registrada

### Links Rastreados

Todos os links HTTP/HTTPS são convertidos:

**Original:**
```html
<a href="http://localhost:5173/produtos">Ver Produtos</a>
```

**Convertido:**
```html
<a href="http://localhost:5173/api/track/click/camp_123/abc456?url=http://localhost:5173/produtos">Ver Produtos</a>
```

Quando clicam → passa pelo tracker → redireciona → clique registrado

---

## 📁 Estrutura de Arquivos

```
SouvenirEditions/
├── src/
│   └── send_emails.py          # Script de envio
├── email_template.html          # Template do email
├── emails_frequentes.csv        # Lista padrão (opcional)
├── blacklist.csv                # Emails bloqueados (opcional)
├── campaign_stats/              # Estatísticas das campanhas
│   ├── camp_1234.json
│   └── camp_5678.json
└── campaign_*.csv               # CSVs baixados pelo sistema
```

---

## 🔧 Configuração

### Variáveis de Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto:

```env
EMAIL_USER=seu-email@gmail.com
EMAIL_PASSWORD=sua-senha-app
```

**IMPORTANTE:** Para Gmail, use uma "Senha de App":
1. Acesse https://myaccount.google.com/security
2. Ative "Verificação em duas etapas"
3. Gere uma "Senha de app" para "Outro (nome personalizado)"
4. Use essa senha no `.env`

### Ajustar URL de Rastreamento

No arquivo `send_emails.py`, linha 18:

```python
# Desenvolvimento
TRACKING_BASE_URL = "http://localhost:5173/api/track"

# Produção (quando hospedar)
TRACKING_BASE_URL = "https://souvenireditions.com.br/api/track"
```

---

## 📝 Formato do Arquivo de Estatísticas

`campaign_stats/camp_1234.json`:

```json
{
  "campaign_id": "camp_1234",
  "campaign_name": "Promoção Carnaval",
  "created_at": "2026-02-05T17:00:00",
  "emails": [
    {
      "email": "cliente@example.com",
      "email_id": "abc123def456",
      "name": "João",
      "sent_at": "2026-02-05T17:01:23",
      "status": "sent",
      "opened": false,
      "clicked": false
    }
  ]
}
```

---

## ⚠️ Importante

### Limitações Atuais (Fase 1 - Sem Backend)

- ❌ Rastreamento **NÃO** funciona ainda (precisa de backend)
- ✅ Emails são enviados normalmente
- ✅ Pixels e links rastreados são inseridos corretamente
- ✅ Estatísticas são salvas em JSON
- ✅ Interface mostra campanhas mockadas

### Próximos Passos (Fase 2)

Para ativar o rastreamento real:
1. Criar backend API (Node.js ou PHP)
2. Implementar endpoints `/api/track/open` e `/api/track/click`
3. Atualizar JSON quando aberturas/cliques acontecerem
4. Frontend ler JSON e atualizar dashboard

---

## 🎯 Exemplo Completo de Fluxo

```bash
# 1. Login no admin e criar campanha "Aniversariantes Fevereiro"
# 2. Baixa: campaign_camp_1738777123.csv

# 3. Enviar emails
python send_emails.py \
  --campaign camp_1738777123 \
  --name "Aniversariantes Fevereiro" \
  --file campaign_camp_1738777123.csv \
  --subject "Parabéns pelo seu aniversário! 🎉"

# 4. Acompanhar no Admin → Newsletter
# Dashboard mostra: Enviados, Aberturas, Cliques
```

---

## 📧 Dicas

1. **Teste antes de enviar em massa:**
   ```python
   # Crie um CSV de teste com 2-3 emails seus
   python send_emails.py --campaign test_123 --file teste.csv
   ```

2. **Respeite limites do Gmail:**
   - Máx 500 emails/dia (conta free)
   - Máx 2000 emails/dia (Google Workspace)
   - Use pause de 2-3 segundos entre envios (já configurado)

3. **Template HTML:**
   - Personalize `email_template.html`
   - Use `{{nome}}` para personalizar nome
   - Use `{{unsubscribe_url}}` para descadastramento

---

**Pronto para usar! 🚀**
