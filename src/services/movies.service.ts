import apiClient from '../utils/api';
import { Movie, MovieFormData } from '@/types/movie';

class MoviesService {
  async getMovies(page: number = 1, limit: number = 8): Promise<{ movies: Movie[]; total: number; page: number; totalPages: number }> {
    try {
      const response = await apiClient.get<{ movies: Movie[]; total: number; page: number; totalPages: number }>('/movies', {
        params: { page, limit },
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      }
      throw new Error('Failed to fetch movies');
    }
  }

  async getMovie(id: string): Promise<Movie> {
    try {
      const response = await apiClient.get<Movie>(`/movies/${id}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      }
      if (error.response?.status === 404) {
        throw new Error('Movie not found');
      }
      throw new Error('Failed to fetch movie');
    }
  }

  async createMovie(movieData: MovieFormData): Promise<Movie> {
    const formData = new FormData();
    formData.append('title', movieData.title);
    formData.append('publishingYear', movieData.publishingYear.toString());
    
    if (movieData.poster) {
      formData.append('poster', movieData.poster);
    }

    try {
      const response = await apiClient.post<Movie>('/movies', formData);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      }
      const errorMessage = error.response?.data?.message || error.message || 'Failed to create movie';
      throw new Error(errorMessage);
    }
  }

  async updateMovie(id: string, movieData: MovieFormData): Promise<Movie> {
    const formData = new FormData();
    formData.append('title', movieData.title);
    formData.append('publishingYear', movieData.publishingYear.toString());
    
    if (movieData.poster) {
      formData.append('poster', movieData.poster);
    }

    try {
      const response = await apiClient.put<Movie>(`/movies/${id}`, formData);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      }
      if (error.response?.status === 404) {
        throw new Error('Movie not found');
      }
      const errorMessage = error.response?.data?.message || error.message || 'Failed to update movie';
      throw new Error(errorMessage);
    }
  }

  async deleteMovie(id: string): Promise<void> {
    try {
      await apiClient.delete(`/movies/${id}`);
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please login again.');
      }
      if (error.response?.status === 404) {
        throw new Error('Movie not found');
      }
      throw new Error('Failed to delete movie');
    }
  }
}

export const moviesService = new MoviesService();

