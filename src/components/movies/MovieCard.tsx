'use client';

import { Card, CardContent, Typography, Box } from '@mui/material';
import { Movie } from '@/types/movie';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useState } from 'react';
import styles from './MovieCard.module.css';

interface MovieCardProps {
  movie: Movie;
  onEdit?: (movie: Movie) => void;
  onDelete?: (movieId: string) => void;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      className={styles.card}
      onClick={() => movie.id && router.push(`/movies/${movie.id}/edit`)}
    >
      <Box className={styles.imageContainer}>
        {movie.poster && !imageError ? (
          <Box className={styles.imageWrapper}>
            <Image
              src={movie.poster}
              alt={movie.title}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              unoptimized
              onError={() => setImageError(true)}
            />
          </Box>
        ) : (
          <Box className={styles.emptyPoster}>
            <Typography variant="body2" color="text.secondary">
              No Poster
            </Typography>
          </Box>
        )}
      </Box>
      <CardContent className={styles.content}>
        <Typography
          variant="h6"
          component="h3"
          className={styles.title}
        >
          {movie.title}
        </Typography>
        <Typography
          variant="body2"
          className={styles.year}
        >
          {movie.publishingYear}
        </Typography>
      </CardContent>
    </Card>
  );
}

