// Configuración de la API
export const API_CONFIG = {
  BASE_URL: "http://localhost:3000/api",
  ENDPOINTS: {
    // Stores
    STORES: "/stores",
    STORE_BY_NIT: (nit) => `/stores/${nit}`,
    STORE_PRODUCTS: (nit) => `/stores/${nit}/products`,

    // Products
    PRODUCTS: "/products",
    PRODUCT_BY_ID: (id) => `/products/${id}`,

    // Auth (por ahora usando stores)
    LOGIN: "/stores", // Usamos stores para login
    REGISTER: "/stores",

    // Search (por ahora usando stores)
    SEARCH: "/stores",
  },
};

// Función helper para construir URLs completas
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Función helper para headers comunes
export const getHeaders = (includeAuth = false) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (includeAuth && window.app?.authManager?.token) {
    headers["Authorization"] = `Bearer ${window.app.authManager.token}`;
  }

  return headers;
};
