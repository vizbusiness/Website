import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sendContactMessage } from '../services/contactService.js';
import { useToast } from '../../contexts/ToastContext.jsx';

// Query Keys
export const contactKeys = {
  all: ['contacts'],
  lists: () => [...contactKeys.all, 'list'],
};

// Send contact message mutation hook
export const useSendContactMessage = (resetForm) => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: sendContactMessage,
    onSuccess: (data) => {
      // Invalidate and refetch contact messages after successful send
      queryClient.invalidateQueries({ queryKey: contactKeys.lists() });

      // Reset form after successful submission
      if (resetForm) {
        resetForm();
      }

      // Show success message from API response
      // Handle both {"status":"success","message":"..."} and {"message":"..."} formats
      if (data.status === 'success' && data.message) {
        showSuccess(data.message);
      } else if (data.message) {
        showSuccess(data.message);
      } else {
        showSuccess('Message sent successfully!');
      }
    },
    onError: (error) => {
      showError(error.message || 'Failed to send message. Please try again.');
    },
  });
};
