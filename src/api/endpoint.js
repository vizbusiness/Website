// API Endpoints Configuration
// Remove trailing slash if present
const getBaseUrl = () => {
  const url = import.meta.env.VITE_API_BASE_URL || 'https://api.visualizefashion.com';
  if (!url || typeof url !== 'string') {
    return '';
  }
  return url.replace(/\/$/, ''); // Remove trailing slash
};

const API_BASE_URL = getBaseUrl();

// API Configuration
export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  TIMEOUT: 10000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// API Endpoints
export const endpoints = {
  BETA: {
    JOIN: `${API_BASE_URL}/api/v1/common/join-beta-program`,
  },
  CONTACT: {
    SEND_MESSAGE: `${API_BASE_URL}/api/v1/common/contact_us`,
  },
  NEWSLETTER: {
    SUBSCRIBE: `${API_BASE_URL}/api/v1/common/newsletter`,
  },
  RESETPASSWORD: {
    RESET: `${API_BASE_URL}/api/v1/user/auth/reset-password`,
  },
  TERMS: {
    GET: `${API_BASE_URL}/api/v1/common/legal-content/terms_and_conditions`
  },
  PRIVACY: {
    GET: `${API_BASE_URL}/api/v1/common/legal-content/privacy_policy`
  }
};

// Default export
export default endpoints;
