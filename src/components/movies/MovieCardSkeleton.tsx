'use client';

import { Card, CardContent, Box, Skeleton } from '@mui/material';
import styles from './MovieCard.module.css';
import skeletonStyles from './MovieCardSkeleton.module.css';

export default function MovieCardSkeleton() {
  return (
    <Card className={styles.card}>
      <Box className={styles.imageContainer}>
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          className={skeletonStyles.skeletonImage}
          animation="wave"
        />
      </Box>
      <CardContent className={styles.content}>
        <Skeleton
          variant="text"
          width="80%"
          height={24}
          className={skeletonStyles.skeletonTitle}
          animation="wave"
        />
        <Skeleton
          variant="text"
          width="40%"
          height={20}
          className={skeletonStyles.skeletonYear}
          animation="wave"
        />
      </CardContent>
    </Card>
  );
}

