import { endpoints, API_CONFIG } from '../endpoint.js';

/**
 * Contact Service - Handles all contact-related API calls
 */

// Send contact message
export const sendContactMessage = async (messageData) => {
  const response = await fetch(endpoints.CONTACT.SEND_MESSAGE, {
    method: 'POST',
    headers: {
      ...API_CONFIG.HEADERS,
    },
    body: JSON.stringify(messageData),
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


