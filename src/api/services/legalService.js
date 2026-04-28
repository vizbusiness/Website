import { endpoints, API_CONFIG } from '../endpoint.js';

/**
 * Legal Service - Handles fetching legal content like Terms & Conditions and Privacy Policy
 */

// Get Terms & Conditions
export const getTermsAndConditions = async () => {
    const response = await fetch(endpoints.TERMS.GET, {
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

// Get Privacy Policy
export const getPrivacyPolicy = async () => {
    const response = await fetch(endpoints.PRIVACY.GET, {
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
