'use client';

import { Box, Typography, Button } from '@mui/material';
import { Add } from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';
import MovieCardSkeleton from './MovieCardSkeleton';
import { useI18n } from '@/i18n/I18nProvider';
import styles from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  onEdit?: (movie: Movie) => void;
  onDelete?: (movieId: string) => void;
}

export default function MovieGrid({ movies, loading = false, onEdit, onDelete }: MovieGridProps) {
  const router = useRouter();
  const { t } = useI18n();

  if (loading) {
    return (
      <Box className={styles.grid}>
        {Array.from({ length: 8 }).map((_, index) => (
          <MovieCardSkeleton key={`skeleton-${index}`} />
        ))}
      </Box>
    );
  }

  if (movies.length === 0) {
    return (
      <Box className={styles.emptyContainer}>
        <Typography variant="h4" className={styles.emptyTitle}>
          {t('movies.emptyList')}
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => router.push('/movies/add')}
          className={styles.emptyButton}
        >
          {t('movies.addNewMovie')}
        </Button>

        <Box className={styles.waveBottom} />
        <Box className={styles.waveTop} />
      </Box>
    );
  }

  return (
    <Box className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id || movie.title}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </Box>
  );
}

