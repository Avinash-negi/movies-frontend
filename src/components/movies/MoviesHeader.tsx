'use client';

import { Box, Typography, IconButton } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/i18n/I18nProvider';
import styles from './MoviesHeader.module.css';

export default function MoviesHeader() {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <Box className={styles.header}>
      <Box className={styles.titleContainer}>
        <Typography
          variant="h4"
          component="h1"
          className={styles.title}
        >
          {t('movies.myMovies')}
        </Typography>
        <IconButton
          onClick={() => router.push('/movies/add')}
          className={styles.addButton}
          sx={{
            backgroundColor: '#092C39 !important',
            color: '#FFFFFF !important',
            '&:hover': {
              backgroundColor: 'rgba(9, 44, 57, 0.8) !important',
            },
            '& .MuiSvgIcon-root': {
              color: '#FFFFFF !important',
            },
          }}
        >
          <Add />
        </IconButton>
      </Box>
    </Box>
  );
}

