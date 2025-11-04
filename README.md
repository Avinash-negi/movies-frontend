# Movie Database - Frontend

A modern Next.js application with Material UI for managing a movie database. Features authentication, CRUD operations, image uploads, and responsive design.

## 🚀 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Material UI (MUI)** - UI component library
- **Emotion** - CSS-in-JS library (required by MUI)
- **Axios** - HTTP client for API calls
- **React Context API** - State management
- **CSS Modules** - Component-scoped styling
- **Day.js** - Date manipulation library
- **@mui/x-date-pickers** - Date picker components

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (see backend README)

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the `frontend` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```
   
   Or use the default which is `http://localhost:3001/api`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── login/              # Login page
│   │   ├── movies/             # Movies pages
│   │   │   ├── page.tsx        # Movies list
│   │   │   ├── add/            # Add movie page
│   │   │   └── [id]/edit/      # Edit movie page
│   │   ├── theme.ts            # MUI theme configuration
│   │   ├── ThemeRegistry.tsx   # Theme provider wrapper
│   │   ├── AppProviders.tsx    # Context providers wrapper
│   │   └── globals.css         # Global styles & CSS variables
│   ├── components/             # React components
│   │   ├── common/             # Shared components
│   │   │   └── DatePickerProvider.tsx
│   │   ├── layout/             # Layout components
│   │   │   ├── AppLayout.tsx
│   │   │   └── Header.tsx
│   │   ├── login/              # Login components
│   │   │   └── LoginForm.tsx
│   │   └── movies/             # Movie-related components
│   │       ├── AddMovieForm.tsx
│   │       ├── EditMovieForm.tsx
│   │       ├── MovieCard.tsx
│   │       ├── MovieCardSkeleton.tsx
│   │       ├── MovieGrid.tsx
│   │       ├── MoviesHeader.tsx
│   │       └── Pagination.tsx
│   ├── context/                # React Context providers
│   │   ├── AuthContext.tsx     # Authentication state
│   │   └── MoviesContext.tsx   # Movies state
│   ├── services/               # API service modules
│   │   ├── auth.service.ts     # Authentication API
│   │   ├── movies.service.ts   # Movies API
│   │   └── index.ts            # Service exports
│   ├── utils/                  # Utility functions
│   │   ├── api.ts              # Axios instance & interceptors
│   │   ├── constants.ts        # Frontend constants
│   │   └── validation.ts       # Validation helpers
│   ├── types/                  # TypeScript type definitions
│   │   ├── movie.ts
│   │   └── user.ts
│   └── i18n/                   # Internationalization
│       ├── I18nProvider.tsx    # i18n context provider
│       └── translations.ts     # Translation strings
├── public/                     # Static assets
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── package.json
```

## 🎨 Features

### Authentication
- Login page with email/password
- JWT token-based authentication
- Protected routes
- Automatic token refresh
- Logout functionality

### Movie Management
- View paginated movie list
- Add new movies with poster upload
- Edit existing movies
- Delete movies
- Image preview before upload
- Skeleton loaders for better UX

### UI/UX
- Responsive design (mobile, tablet, desktop)
- Material UI components
- Custom theme with dark teal color scheme
- Loading states
- Error handling
- Form validation
- Date picker for publishing year

### State Management
- React Context API for global state
- `AuthContext` - Authentication state
- `MoviesContext` - Movies state (available but currently using local state)
- `I18nProvider` - Internationalization (English only)

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Frontend sends request to `/api/auth/login`
3. Backend returns JWT token and user data
4. Token stored in `localStorage`
5. Token automatically included in API requests via Axios interceptor
6. On 401 errors, user redirected to login page

## 🌐 API Integration

### Axios Configuration

The application uses a centralized Axios instance (`src/utils/api.ts`):

**Request Interceptor:**
- Automatically adds JWT token to Authorization header
- Handles FormData content type

**Response Interceptor:**
- Handles 401 errors (redirects to login)
- Removes token from localStorage on unauthorized access

### API Services

**Auth Service** (`src/services/auth.service.ts`):
- `login(credentials)` - Authenticate user

**Movies Service** (`src/services/movies.service.ts`):
- `getMovies(page, limit)` - Fetch paginated movies
- `getMovie(id)` - Fetch single movie
- `createMovie(movieData)` - Create new movie
- `updateMovie(id, movieData)` - Update movie
- `deleteMovie(id)` - Delete movie

## 🎯 Routing

### Pages
- `/` - Home page (redirects to movies if authenticated)
- `/login` - Login page
- `/movies` - Movies list page
- `/movies/add` - Add new movie
- `/movies/[id]/edit` - Edit movie

### Route Protection

Protected routes check authentication status:
```typescript
const { isAuthenticated, loading } = useAuth();

if (loading) return <LoadingSpinner />;
if (!isAuthenticated) redirect('/login');
```

## 🎨 Styling

### CSS Modules
Components use CSS Modules for scoped styling:
- `ComponentName.module.css` - Component-specific styles
- Imported as `styles` object in components
- No global style conflicts

### Theme Configuration
Material UI theme configured in `src/app/theme.ts`:
- Custom color palette (dark teal primary color)
- Typography settings
- Component overrides

### CSS Variables
Global CSS variables defined in `src/app/globals.css`:
```css
--color-dark-teal: #1E3A4A;
--color-green: #6FCF97;
--color-white: #FFFFFF;
--color-gray-light: #B0B0B0;
/* ... more colors ... */
```

## 📱 Responsive Design

The application is fully responsive:
- **Mobile**: Stacked layout, full-width cards
- **Tablet**: 2-column grid
- **Desktop**: 3-4 column grid

Uses Material UI breakpoints:
- `xs`: 0px
- `sm`: 600px
- `md`: 900px
- `lg`: 1200px
- `xl`: 1536px

## 🔄 State Management

### AuthContext
```typescript
const {
  user,              // Current user object
  token,             // JWT token
  isAuthenticated,  // Boolean auth status
  login,            // Login function
  logout,           // Logout function
  loading           // Loading state
} = useAuth();
```

### MoviesContext
```typescript
const {
  movies,           // Movies array
  setMovies,        // Set movies array
  addMovie,         // Add new movie
  updateMovie,      // Update existing movie
  removeMovie        // Remove movie
} = useMovies();
```

## 📝 Form Validation

### Frontend Validation
- Email format validation
- Password minimum length (6 characters)
- Movie title required
- Publishing year: 1900-2035
- Image file type (JPEG, JPG, PNG, GIF)
- Image file size (max 10MB)

### Validation Messages
All validation messages are centralized in `src/i18n/translations.ts`

## 🖼️ Image Handling

### Upload Flow
1. User selects image file
2. Frontend validates file type and size
3. Image preview shown before upload
4. FormData created with image file
5. Uploaded to backend via POST/PUT request
6. Backend stores file and returns URL
7. Movie card displays image

### Image Display
- Uses Next.js `Image` component for optimization
- Fallback "No Poster" display for missing images
- Error handling for failed image loads

## 🌍 Internationalization (i18n)

Currently supports English only:
- All user-facing strings in `src/i18n/translations.ts`
- Use `useI18n()` hook to access translations:
```typescript
const { t } = useI18n();
t('movies.myMovies') // Returns "My movies"
```

## 🛠️ Development

### TypeScript
Strict TypeScript configuration for type safety:
- All components typed
- API responses typed
- Form data typed

### Code Quality
- ESLint configured
- TypeScript strict mode
- Consistent code formatting

## 🚨 Error Handling

### API Errors
- Network errors caught and displayed
- 401 errors trigger logout
- Validation errors shown inline
- User-friendly error messages

### Image Errors
- Invalid file type errors
- File too large errors
- Displayed with error messages

## 📦 Dependencies

### Core Dependencies
- `next` - Next.js framework
- `react`, `react-dom` - React library
- `@mui/material` - Material UI components
- `@mui/x-date-pickers` - Date picker components
- `axios` - HTTP client
- `dayjs` - Date manipulation

### Development Dependencies
- `typescript` - TypeScript compiler
- `eslint` - Code linting
- `@tailwindcss/postcss` - Tailwind CSS (for some utilities)

## 🔧 Configuration

### Next.js Config (`next.config.ts`)
- Image domain configuration for backend uploads
- Remote patterns for `localhost:3001/uploads/**`

### Environment Variables
- `NEXT_PUBLIC_API_URL` - Backend API URL (default: `http://localhost:3001/api`)

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Material UI Documentation](https://mui.com/)
- [Axios Documentation](https://axios-http.com/docs/intro)

## 🐛 Troubleshooting

### Common Issues

**Images not loading:**
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify backend is running and serving uploads
- Check browser console for CORS errors

**Authentication not working:**
- Verify backend API is accessible
- Check JWT token in localStorage
- Ensure token is being sent in requests

**Date picker not rendering:**
- Ensure `DatePickerProvider` wraps the component
- Check browser console for errors

## 📄 License

This project is part of a full-stack developer assignment.
