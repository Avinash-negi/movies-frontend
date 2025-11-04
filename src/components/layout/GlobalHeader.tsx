'use client';

import { Box, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/i18n/I18nProvider';
import styles from './GlobalHeader.module.css';

export default function GlobalHeader() {
  const { logout, isAuthenticated } = useAuth();
  const { t } = useI18n();

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <Box className={styles.header}>
      <Button
        onClick={handleLogout}
        endIcon={<ArrowForward />}
        className={styles.logoutButton}
      >
        {t('common.logout')}
      </Button>
    </Box>
  );
}

