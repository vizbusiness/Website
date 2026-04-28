import { useQuery } from '@tanstack/react-query';
import { getTermsAndConditions, getPrivacyPolicy } from '../services/legalService.js';

// Query Keys
export const legalKeys = {
    all: ['legal'],
    terms: () => [...legalKeys.all, 'terms'],
    privacy: () => [...legalKeys.all, 'privacy'],
};

// Hook for fetching Terms & Conditions
export const useTermsAndConditions = () => {
    return useQuery({
        queryKey: legalKeys.terms(),
        queryFn: getTermsAndConditions,
        staleTime: 60 * 60 * 1000, // 1 hour
        gcTime: 24 * 60 * 60 * 1000, // 24 hours
    });
};

// Hook for fetching Privacy Policy
export const usePrivacyPolicy = () => {
    return useQuery({
        queryKey: legalKeys.privacy(),
        queryFn: getPrivacyPolicy,
        staleTime: 60 * 60 * 1000, // 1 hour
        gcTime: 24 * 60 * 60 * 1000, // 24 hours
    });
};
