# Project Structure

## Directory Layout

```
frontend/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout with Header
│   │   ├── page.tsx                  # Home page
│   │   ├── login/
│   │   │   └── page.tsx              # Login page
│   │   ├── movies/
│   │   │   ├── page.tsx              # Movies list page
│   │   │   ├── add/
│   │   │   │   └── page.tsx          # Add movie page
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx      # Edit movie page (dynamic route)
│   │   ├── theme.ts                  # MUI theme configuration
│   │   └── ThemeRegistry.tsx         # MUI ThemeProvider wrapper
│   │
│   ├── components/                    # Reusable React components
│   │   └── layout/
│   │       ├── AppLayout.tsx          # Main app layout wrapper
│   │       └── Header.tsx             # Navigation header
│   │
│   ├── types/                         # TypeScript type definitions
│   │   ├── movie.ts                  # Movie interface and types
│   │   └── user.ts                   # User and auth types
│   │
│   ├── lib/                           # Library utilities
│   │   └── api.ts                     # API configuration
│   │
│   └── utils/                         # Utility functions
│       └── constants.ts               # App constants (routes, endpoints)
│
├── public/                            # Static assets
└── package.json
```

## Routes

- `/` - Home page
- `/login` - Login page
- `/movies` - Movies list page
- `/movies/add` - Add new movie page
- `/movies/[id]/edit` - Edit movie page (dynamic route)

## Type Definitions

### Movie
- `id?: string`
- `title: string`
- `publishingYear: number`
- `poster?: string`
- `posterFile?: File`

### User & Auth
- `User` interface
- `LoginCredentials` interface
- `AuthResponse` interface

## Next Steps

1. Implement login page UI (TODO #3)
2. Implement movies list page UI (TODO #4)
3. Implement add/edit movie pages (TODO #5, #6)
4. Set up state management (TODO #7)
5. Add form validation (TODO #8)

