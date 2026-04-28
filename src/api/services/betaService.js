import { endpoints, API_CONFIG } from '../endpoint.js';

/**
 * Beta Service - Handles all beta program related API calls
 */

// Join beta program
export const joinBetaProgram = async (userData) => {
  const response = await fetch(endpoints.BETA.JOIN, {
    method: 'POST',
    headers: {
      ...API_CONFIG.HEADERS,
    },
    body: JSON.stringify(userData),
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

// Transform form data to API payload format
export const transformFormDataToPayload = (formData) => {
  // Extract country code and mobile number from phone input
  const phoneValue = formData.phoneNumber || '';
  const countryCode = phoneValue.startsWith('+') ? phoneValue.substring(0, 3) : '+1';
  const mobileNumber = phoneValue.replace(/^\+\d{1,3}/, '');

  return {
    basic_details: {
      name: formData.fullName || '',
      email: formData.email || '',
      country_code: countryCode,
      mobile_number: mobileNumber,
      currency: formData.currency || 'USD'
    },
    personal_details: {
      height:
        formData.height && typeof formData.height === 'object' && 'foot' in formData.height && 'inches' in formData.height
          ? { foot: parseInt(formData.height.foot, 10), inches: parseInt(formData.height.inches, 10) }
          : formData.height != null && formData.height !== ''
            ? parseInt(formData.height, 10)
            : null,
      weight: formData.weight ? parseInt(formData.weight, 10) : null,
      gender: formData.gender || null,
      age: formData.age ? parseInt(formData.age) : null
    },
    measurements: {
      waist: formData.waist ? parseInt(formData.waist) : null,
      chest: formData.chest ? parseInt(formData.chest) : null,
      inseam: formData.inseam ? parseInt(formData.inseam) : null,
      shoulders: formData.shoulders ? parseInt(formData.shoulders) : null,
      body_type: formData.bodyType || null
    }
  };
};

// Get beta program status
export const getBetaProgramStatus = async (userId) => {
  const response = await fetch(`${endpoints.BETA.JOIN}/${userId}`, {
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
