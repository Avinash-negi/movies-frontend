export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  MOVIES: '/movies',
  ADD_MOVIE: '/movies/add',
  EDIT_MOVIE: (id: string) => `/movies/${id}/edit`,
} as const;

