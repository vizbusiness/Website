import { endpoints, API_CONFIG } from '../endpoint.js';

/**
 * Password Service - Handles password reset API calls
 */

// Reset password
export const resetPassword = async (passwordData) => {
  const response = await fetch(endpoints.RESETPASSWORD.RESET, {
    method: 'PATCH',
    headers: {
      ...API_CONFIG.HEADERS,
    },
    body: JSON.stringify(passwordData),
  });

  const data = await response.json();

  // Check for API-level error status
  if (data.status === 'error') {
    throw new Error(data.message || 'An error occurred');
  }

  // Check for HTTP error status
  if (!response.ok) {
    throw new Error(data.message || `HTTP error! status: ${response.status}`);
  }

  return data;
};

