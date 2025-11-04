'use client';

import { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import MoviesHeader from '@/components/movies/MoviesHeader';
import MovieGrid from '@/components/movies/MovieGrid';
import Pagination from '@/components/movies/Pagination';
import GlobalHeader from '@/components/layout/GlobalHeader';
import { Movie } from '@/types/movie';
import { moviesService } from '@/services';
import { useAuth } from '@/context/AuthContext';
import styles from '../pages.module.css';

const ITEMS_PER_PAGE = 8;

export default function MoviesPage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchMovies();
    }
  }, [currentPage, isAuthenticated]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await moviesService.getMovies(currentPage, ITEMS_PER_PAGE);
      
      const backendBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api').replace('/api', '');
      const moviesWithFullUrls = response.movies.map(movie => {
        let posterUrl = movie.poster;
        if (posterUrl && !posterUrl.startsWith('http')) {
          posterUrl = `${backendBaseUrl}${posterUrl}`;
        }
        return {
          ...movie,
          poster: posterUrl,
        };
      });
      setMovies(moviesWithFullUrls);
      setTotalPages(response.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to load movies');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (movie: Movie) => {
  };

  const handleDelete = async (movieId: string) => {
    try {
      await moviesService.deleteMovie(movieId);
      await fetchMovies();
    } catch (err: any) {
      console.error('Error deleting movie:', err);
      alert(err.message || 'Failed to delete movie');
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (authLoading) {
    return (
      <Box className={styles.pageBackground}>
        <GlobalHeader />
        <Box>
          <MoviesHeader />
          <MovieGrid movies={[]} loading={true} onEdit={handleEdit} onDelete={handleDelete} />
        </Box>
      </Box>
    );
  }

  if (!loading && movies.length === 0) {
    return (
      <>
        <GlobalHeader />
        <MovieGrid movies={[]} onEdit={handleEdit} onDelete={handleDelete} />
      </>
    );
  }

  return (
    <Box className={styles.pageBackground}>
      <GlobalHeader />
      <Box>
        <MoviesHeader />
        {error && (
          <Box className={styles.errorMessage}>
            {error}
          </Box>
        )}
        <MovieGrid movies={movies} loading={loading} onEdit={handleEdit} onDelete={handleDelete} />
        {totalPages > 1 && !loading && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </Box>
    </Box>
  );
}
