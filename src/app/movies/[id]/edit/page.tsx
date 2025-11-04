'use client';

import { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';
import EditMovieForm from '@/components/movies/EditMovieForm';
import GlobalHeader from '@/components/layout/GlobalHeader';
import styles from '../../../pages.module.css';

interface EditMoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditMoviePage({ params }: EditMoviePageProps) {
  const [movieId, setMovieId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const resolveParams = async () => {
      const resolvedParams = await params;
      setMovieId(resolvedParams.id);
    };
    resolveParams();
  }, [params]);

  if (!mounted || !movieId) {
    return (
      <Box className={styles.loadingBoxSecondary}>
        <GlobalHeader />
        <CircularProgress sx={{ color: 'var(--color-white)' }} />
      </Box>
    );
  }

  return (
    <Box className={styles.pageBackgroundSecondary}>
      <GlobalHeader />
      <EditMovieForm movieId={movieId} />
    </Box>
  );
}

