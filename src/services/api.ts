// API Service - Souvenir Editions

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Helper function for API calls
async function apiCall(endpoint: string, options: any = {}) {
    const url = `${API_URL}${endpoint}`;

    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Erro na requisição');
        }

        return data;
    } catch (error) {
        console.error(`API Error [${endpoint}]:`, error);
        throw error;
    }
}

// Collections API
export const collectionsAPI = {
    getAll: () => apiCall('/collections'),

    getBySlug: (slug: string) => apiCall(`/collections/${slug}`),
};

// Product Types API
export const productTypesAPI = {
    getAll: () => apiCall('/products/types'),
};

// Products API
export const productsAPI = {
    getAll: (params: any = {}) => {
        const queryString = new URLSearchParams();

        if (params.collection) queryString.append('collection', params.collection);
        if (params.type) queryString.append('type', params.type);
        if (params.featured) queryString.append('featured', params.featured);
        if (params.sort) queryString.append('sort', params.sort);
        if (params.limit) queryString.append('limit', params.limit);
        if (params.search) queryString.append('search', params.search);

        const query = queryString.toString();
        return apiCall(`/products${query ? `?${query}` : ''}`);
    },

    getById: (id: string | number) => apiCall(`/products/${id}`),

    getFeatured: (limit: number = 4) => apiCall(`/products?featured=true&limit=${limit}`),

    getByCollection: (collection: string, limit: any = null) => {
        const query = limit ? `?collection=${collection}&limit=${limit}` : `?collection=${collection}`;
        return apiCall(`/products${query}`);
    },

    getByType: (type: string, limit: any = null) => {
        const query = limit ? `?type=${type}&limit=${limit}` : `?type=${type}`;
        return apiCall(`/products${query}`);
    },

    search: (query: string) => apiCall(`/products?search=${encodeURIComponent(query)}`),
};

// Orders API
export const ordersAPI = {
    create: (orderData: any) => apiCall('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
    }),

    getById: (id) => apiCall(`/orders/${id}`),
};

// Health check
export const healthCheck = () => apiCall('/health');

export default {
    collectionsAPI,
    productTypesAPI,
    productsAPI,
    ordersAPI,
    healthCheck,
};
