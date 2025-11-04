'use client';

import { Box, Container } from '@mui/material';
import { ReactNode } from 'react';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <Box className={styles.container}>
      <Container maxWidth="lg" className={styles.content}>
        {children}
      </Container>
    </Box>
  );
}

