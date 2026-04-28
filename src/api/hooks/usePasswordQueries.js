import { useMutation } from '@tanstack/react-query';
import { resetPassword } from '../services/passwordService.js';
import { useToast } from '../../contexts/ToastContext.jsx';

// Query Keys
export const passwordKeys = {
  all: ['password'],
};

// Reset password mutation hook
export const useResetPassword = () => {
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      // Show success message from API response
      if (data.status === 'success' && data.message) {
        showSuccess(data.message);
      } else if (data.message) {
        showSuccess(data.message);
      } else {
        showSuccess('Password reset successfully!');
      }
    },
    onError: (error) => {
      showError(error.message || 'Failed to reset password. Please try again.');
    },
  });
};

