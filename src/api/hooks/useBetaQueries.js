import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { joinBetaProgram, getBetaProgramStatus, transformFormDataToPayload } from '../services/betaService.js';
import { useToast } from '../../contexts/ToastContext.jsx';

// Query Keys
export const betaKeys = {
  all: ['beta'],
  status: (userId) => [...betaKeys.all, 'status', userId],
};

// Get beta program status query hook
export const useBetaProgramStatus = (userId) => {
  return useQuery({
    queryKey: betaKeys.status(userId),
    queryFn: () => getBetaProgramStatus(userId),
    enabled: !!userId, // Only fetch if userId is provided
  });
};

// Join beta program mutation hook
export const useJoinBetaProgram = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: (formData) => {
      const payload = transformFormDataToPayload(formData);
      return joinBetaProgram(payload);
    },
    onSuccess: (data, variables) => {
      // Invalidate beta status for the user
      if (variables.userId) {
        queryClient.invalidateQueries({ 
          queryKey: betaKeys.status(variables.userId) 
        });
      }
      
      // Show success message from API response
      // Handle both {"status":"success","message":"..."} and {"message":"..."} formats
      if (data.status === 'success' && data.message) {
        showSuccess(data.message);
      } else if (data.message) {
        showSuccess(data.message);
      } else {
        showSuccess('Successfully joined beta program!');
      }
    },
    onError: (error) => {
      showError(error.message || 'Failed to join beta program. Please try again.');
    },
  });
};
