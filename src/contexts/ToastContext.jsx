/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';
import { Snackbar, Alert } from '@mui/material';

const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'success',
    duration: 6000
  });

  const showToast = (message, severity = 'success', duration = 6000) => {
    setToast({
      open: true,
      message,
      severity,
      duration
    });
  };

  const showSuccess = (message, duration = 6000) => {
    showToast(message, 'success', duration);
  };

  const showError = (message, duration = 6000) => {
    showToast(message, 'error', duration);
  };

  const showWarning = (message, duration = 6000) => {
    showToast(message, 'warning', duration);
  };

  const showInfo = (message, duration = 6000) => {
    showToast(message, 'info', duration);
  };

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setToast(prev => ({ ...prev, open: false }));
  };

  const value = {
    showToast,
    showSuccess,
    showError,
    showWarning,
    showInfo
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Snackbar
        open={toast.open}
        autoHideDuration={toast.duration}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{
          top: '100px !important', // Add top margin to account for sticky navbar
        }}
      >
        <Alert
          onClose={handleClose}
          severity={toast.severity}
          sx={{ width: '100%' }}
          variant="filled"
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
};
