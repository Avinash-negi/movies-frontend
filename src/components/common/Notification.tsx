'use client';

import { Snackbar, Alert, AlertColor } from '@mui/material';

interface NotificationProps {
  open: boolean;
  message: string;
  severity: AlertColor;
  onClose: () => void;
}

export default function Notification({ open, message, severity, onClose }: NotificationProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={{
        marginTop: '80px',
        zIndex: 9999,
      }}
    >
      <Alert
        onClose={onClose}
        severity={severity}
        sx={{
          width: '100%',
          minWidth: '300px',
          maxWidth: '500px',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.3)',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: 500,
          '& .MuiAlert-icon': {
            fontSize: '20px',
          },
          '&.MuiAlert-standardSuccess': {
            backgroundColor: '#6FCF97',
            color: '#FFFFFF',
            '& .MuiAlert-icon': {
              color: '#FFFFFF',
            },
          },
          '&.MuiAlert-standardError': {
            backgroundColor: '#FF6B6B',
            color: '#FFFFFF',
            '& .MuiAlert-icon': {
              color: '#FFFFFF',
            },
          },
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}

