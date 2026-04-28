import { endpoints, API_CONFIG } from '../endpoint.js';

/**
 * Newsletter Service - Handles all newsletter related API calls
 */

// Subscribe to newsletter
export const subscribeToNewsletter = async (emailData) => {
  const response = await fetch(endpoints.NEWSLETTER.SUBSCRIBE, {
    method: 'POST',
    headers: {
      ...API_CONFIG.HEADERS,
    },
    body: JSON.stringify(emailData),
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

// Unsubscribe from newsletter
export const unsubscribeFromNewsletter = async (email) => {
  const response = await fetch(`${endpoints.NEWSLETTER.SUBSCRIBE}/unsubscribe`, {
    method: 'POST',
    headers: {
      ...API_CONFIG.HEADERS,
    },
    body: JSON.stringify({ email }),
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

// Get newsletter subscribers (admin endpoint)
export const getNewsletterSubscribers = async (params = {}) => {
  const queryParams = new URLSearchParams(params);
  const url = `${endpoints.NEWSLETTER.SUBSCRIBE}?${queryParams}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      ...API_CONFIG.HEADERS,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
};
