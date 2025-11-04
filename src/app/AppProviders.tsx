'use client';

import React, { useEffect } from 'react';
import ThemeRegistry from './ThemeRegistry';
import { AuthProvider } from '@/context/AuthContext';
import { MoviesProvider } from '@/context/MoviesContext';
import { I18nProvider } from '@/i18n/I18nProvider';

export default function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      const errorMessage = event.message || '';
      
      if (
        errorMessage.includes('message channel closed') ||
        errorMessage.includes('asynchronous response') ||
        errorMessage.includes('Extension context invalidated')
      ) {
        event.stopPropagation();
        return false;
      }
    };

    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason?.message || event.reason || '';
      const reasonString = String(reason);
      
      if (
        reasonString.includes('message channel closed') ||
        reasonString.includes('asynchronous response') ||
        reasonString.includes('Extension context invalidated')
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener('error', handleError, true);
    window.addEventListener('unhandledrejection', handleRejection);

    return () => {
      window.removeEventListener('error', handleError, true);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  return (
    <ThemeRegistry>
      <I18nProvider>
        <AuthProvider>
          <MoviesProvider>{children}</MoviesProvider>
        </AuthProvider>
      </I18nProvider>
    </ThemeRegistry>
  );
}
