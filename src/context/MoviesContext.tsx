import React, { createContext, useContext, useMemo, useState } from 'react';
import type { Movie } from '@/types/movie';

export interface MoviesContextValue {
  movies: Movie[];
  setMovies: (movies: Movie[]) => void;
  addMovie: (movie: Movie) => void;
  updateMovie: (movie: Movie) => void;
  removeMovie: (id: string) => void;
}

const MoviesContext = createContext<MoviesContextValue | undefined>(undefined);

export function MoviesProvider({ children }: { children: React.ReactNode }) {
  const [movies, setMoviesState] = useState<Movie[]>([]);

  const setMovies = (next: Movie[]) => setMoviesState(next);
  const addMovie = (movie: Movie) => setMoviesState((prev) => [movie, ...prev]);
  const updateMovie = (movie: Movie) =>
    setMoviesState((prev) => prev.map((m) => (m.id === movie.id ? { ...m, ...movie } : m)));
  const removeMovie = (id: string) => setMoviesState((prev) => prev.filter((m) => m.id !== id));

  const value = useMemo(
    () => ({ movies, setMovies, addMovie, updateMovie, removeMovie }),
    [movies]
  );

  return <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>;
}

export function useMovies(): MoviesContextValue {
  const ctx = useContext(MoviesContext);
  if (!ctx) throw new Error('useMovies must be used within MoviesProvider');
  return ctx;
}
