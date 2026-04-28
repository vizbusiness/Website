import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  subscribeToNewsletter, 
  unsubscribeFromNewsletter, 
  getNewsletterSubscribers 
} from '../services/newsletterService.js';
import { useToast } from '../../contexts/ToastContext.jsx';

// Query Keys
export const newsletterKeys = {
  all: ['newsletter'],
  subscribers: (params) => [...newsletterKeys.all, 'subscribers', params],
};

// Get newsletter subscribers query hook (admin)
export const useNewsletterSubscribers = (params = {}) => {
  return useQuery({
    queryKey: newsletterKeys.subscribers(params),
    queryFn: () => getNewsletterSubscribers(params),
    enabled: false, // Only fetch when explicitly called
  });
};

// Subscribe to newsletter mutation hook
export const useSubscribeToNewsletter = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: subscribeToNewsletter,
    onSuccess: (data) => {
      // Invalidate subscribers list after successful subscription
      queryClient.invalidateQueries({ queryKey: newsletterKeys.all });
      
      // Show success message from API response
      // Handle both {"status":"success","message":"..."} and {"message":"..."} formats
      if (data.status === 'success' && data.message) {
        showSuccess(data.message);
      } else if (data.message) {
        showSuccess(data.message);
      } else {
        showSuccess('Successfully subscribed to newsletter!');
      }
    },
    onError: (error) => {
      showError(error.message || 'Failed to subscribe to newsletter. Please try again.');
    },
  });
};

// Unsubscribe from newsletter mutation hook
export const useUnsubscribeFromNewsletter = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: unsubscribeFromNewsletter,
    onSuccess: (data) => {
      // Invalidate subscribers list after successful unsubscription
      queryClient.invalidateQueries({ queryKey: newsletterKeys.all });
      
      // Show success message from API response
      // Handle both {"status":"success","message":"..."} and {"message":"..."} formats
      if (data.status === 'success' && data.message) {
        showSuccess(data.message);
      } else if (data.message) {
        showSuccess(data.message);
      } else {
        showSuccess('Successfully unsubscribed from newsletter!');
      }
    },
    onError: (error) => {
      showError(error.message || 'Failed to unsubscribe from newsletter. Please try again.');
    },
  });
};
