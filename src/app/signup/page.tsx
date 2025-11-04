'use client';

import { Box, Container } from '@mui/material';
import SignupForm from '@/components/login/SignupForm';
import styles from '../pages.module.css';

export default function SignupPage() {
  return (
    <Box className={styles.loginPageContainer} suppressHydrationWarning>
      <Container maxWidth="sm" className={styles.loginPageContainerInner}>
        <SignupForm />
      </Container>
    </Box>
  );
}

