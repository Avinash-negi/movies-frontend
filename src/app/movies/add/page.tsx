'use client';

import { Box } from '@mui/material';
import AddMovieForm from '@/components/movies/AddMovieForm';
import GlobalHeader from '@/components/layout/GlobalHeader';
import styles from '../../pages.module.css';

export default function AddMoviePage() {
  return (
    <Box className={styles.pageBackgroundSecondary}>
      <GlobalHeader />
      <AddMovieForm />
    </Box>
  );
}

