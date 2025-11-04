'use client';

import { Box, Container } from '@mui/material';
import LoginForm from '@/components/login/LoginForm';
import styles from '../pages.module.css';

export default function LoginPage() {
  return (
    <Box className={styles.loginPageContainer} suppressHydrationWarning>
      <Container maxWidth="sm" className={styles.loginPageContainerInner}>
        <LoginForm />
      </Container>
    </Box>
  );
}

