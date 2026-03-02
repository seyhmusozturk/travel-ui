# Travel UI - Modern Travel Management SPA

A production-quality React Single Page Application (SPA) for managing travel routes, locations, and transportations. Built with React 18, TypeScript, TailwindCSS, and modern best practices.

## 🚀 Features

### Authentication & Authorization
- **Basic Auth Integration**: Secure authentication with Spring Boot backend
- **Role-Based Access Control**: Admin and Agency roles with different permissions
- **Automatic Auth Token Management**: Basic Auth headers automatically added to all requests
- **Session Persistence**: Auth state persisted in localStorage

### Admin Features
- **📍 Location Management**: Full CRUD operations for travel locations
  - Create, read, update, and delete locations
  - Search and filter by code, name, or city
  - IATA code support
  
- **🚌 Transportation Management**: Full CRUD for transportation routes
  - Multiple transportation types: Flight, Bus, Subway, Uber
  - Operating days scheduling (Mon-Sun)
  - Origin/Destination location selection
  - Validation to prevent circular routes

- **🔍 Route Searching**: Search available routes

### Agency Features
- **🔍 Route Search**: Find available routes
  - Filter by origin, destination, and date
  - Visual display of multi-segment routes
  - Real-time search results

### Common Features
- **Dashboard**: Overview of key statistics and quick actions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark Mode Ready**: Components styled for both light and dark themes
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Smooth loading indicators and skeleton states
- **Toast Notifications**: Real-time feedback for user actions

## 🛠️ Technology Stack

### Frontend
- **React 18.2**: Modern UI library
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool and dev server
- **React Router v6**: Client-side routing
- **React Query (TanStack Query)**: Server state management with caching
- **React Hook Form**: Performant form handling
- **Zod**: TypeScript-first schema validation
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **Sonner**: Toast notifications

### Architecture Patterns
- Component-based architecture
- Custom hooks for API queries
- Context API for auth state
- Error boundaries
- Protected routes
- Response interceptors

## 📋 Prerequisites

- **Node.js**: v16 or higher
- **npm** or **yarn**: Package manager
- **Spring Boot Backend**: Running on `http://localhost:8080`

## 🎬 Getting Started

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd travel-ui
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview  # Preview production build locally
```

## 🔐 Authentication

The application uses HTTP Basic Authentication compatible with the Spring Boot backend.

### Demo Credentials

| Role   | Username | Password    |
|--------|----------|-------------|
| Admin  | `admin`  | `admin123`  |
| Agency | `agency` | `agency123` |

### How Auth Works

1. User enters credentials on the login page
2. Credentials are encoded to Base64 for Basic Auth
3. A test request is made to determine the user's role:
   - If access to `/api/locations` succeeds → **ADMIN**
   - If it fails with 403 → **AGENCY**
4. Auth token is stored in localStorage
5. All subsequent API requests include the `Authorization: Basic ...` header

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/              # Authentication components
│   ├── common/            # Reusable UI components
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Checkbox.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── Dialog.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Table.tsx
│   ├── layout/
│   │   └── Navigation.tsx  # Sidebar & Topbar
│   ├── locations/         # Location management
│   ├── transportations/   # Transportation management
│   └── routes/            # Route search components
├── features/
│   ├── api/              # API client setup
│   └── auth/             # Auth context and logic
├── hooks/
│   └── useApi.ts         # React Query hooks for all APIs
├── lib/
│   └── utils.ts          # Utility functions
├── pages/
│   ├── Login.tsx         # Login page
│   ├── Home.tsx          # Dashboard/Home
│   ├── Locations.tsx     # Location CRUD
│   ├── Transportations.tsx # Transportation CRUD
│   ├── Destinations.tsx   # Route search (RouteSearch component)
│   ├── Bookings.tsx      # Alias to route search
│   └── NotFound.tsx      # 404 page
├── services/
│   └── api.ts            # Axios instance & API methods
├── stores/               # (Optional) Zustand for state
├── types/
│   └── index.ts          # TypeScript type definitions
├── App.tsx               # Main app component with routing
├── main.tsx              # Entry point
└── index.css             # Global styles + Tailwind
```

## 🔌 API Endpoints

The application connects to a Spring Boot backend running on `http://localhost:8080`.

### Base URL
```
/api
```

### Locations (Admin Only)
```
GET    /api/locations              # Get all locations
GET    /api/locations/{id}         # Get location by ID
POST   /api/locations              # Create location
PUT    /api/locations/{id}         # Update location
DELETE /api/locations/{id}         # Delete location
```

### Transportations (Admin Only)
```
GET    /api/transportations        # Get all transportations
GET    /api/transportations/{id}   # Get transportation by ID
POST   /api/transportations        # Create transportation
PUT    /api/transportations/{id}   # Update transportation
DELETE /api/transportations/{id}   # Delete transportation
```

### Routes (Both Admin & Agency)
```
GET /api/routes?originId=X&destinationId=Y&date=YYYY-MM-DD
```

## 🎨 UI Components

### Button
```tsx
<Button variant="primary" size="md" loading={false}>Click Me</Button>
```

### Input
```tsx
<Input label="Name" placeholder="Enter name" error={error} />
```

### Select
```tsx
<Select label="Choose" options={[{value: 1, label: 'One'}]} />
```

### Dialog
```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader><DialogTitle>Title</DialogTitle></DialogHeader>
    Content here
  </DialogContent>
</Dialog>
```

### Table
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## 🪝 Custom Hooks

### useLocations
```tsx
const { data: locations, isLoading, error } = useLocations();
```

### useCreateLocation
```tsx
const mutation = useCreateLocation();
await mutation.mutateAsync(locationData);
```

### useRouteSearch
```tsx
const { data: routes } = useRouteSearch(originId, destinationId, date);
```

All API hooks are available in `src/hooks/useApi.ts`.

## 🚨 Error Handling

- **401 Unauthorized**: Automatic logout and redirect to login
- **403 Forbidden**: User-friendly message
- **Network Errors**: Retry logic with exponential backoff
- **Validation Errors**: Field-level error display with Zod

## 📱 Responsive Design

- **Mobile**: Hamburger menu, single column layout
- **Tablet**: Two-column layout, adjusted spacing
- **Desktop**: Full sidebar, multi-column grids

## 🌐 CORS / Proxy

Development server proxies `/api` requests to `http://localhost:8080` via Vite configuration.

```typescript
// vite.config.ts
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    }
  }
}
```

## 🔄 State Management

### React Query (Server State)
- Automatic caching and invalidation
- Background refetching
- Optimistic updates support

### Context API (Client State)
- Authentication state
- User information
- Role and permissions

### localStorage (Persistence)
- Auth credentials
- User role

## 📊 Performance Optimizations

- Code splitting with React Router
- Lazy loading of routes
- React Query caching strategy
- Memoization of components
- Optimized re-renders with useCallback

## 🧪 Type Safety

All components and functions are fully typed with TypeScript:

```typescript
interface Location {
  id: number;
  locationCode: string;
  locationName: string;
  cityName: string;
  countryName: string;
  iata?: string;
}
```

## 🎯 Development Workflow

1. **Make changes**: Edit files in `src/`
2. **Hot reload**: Vite auto-refreshes (HMR)
3. **Check types**: TypeScript compiler validates in background
4. **Build**: `npm run build` creates optimized `dist/`
5. **Deploy**: Upload `dist/` folder to static hosting

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.ts or use:
npm run dev -- --port 3000
```

### CORS Issues
- Ensure Spring Boot backend is running on `http://localhost:8080`
- Check proxy configuration in `vite.config.ts`

### Auth Token Missing
- Clear localStorage and login again
- Check browser's Storage tab in DevTools

### Blank Page
- Check browser console for errors
- Ensure `npm install` completed successfully
- Try clearing browser cache

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [React Query Docs](https://tanstack.com/query/latest)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)

## 📝 Environment Variables

Create a `.env.local` file if needed:

```
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=Travel UI
```

## 🤝 Contributing

1. Follow TypeScript best practices
2. Use component composition patterns
3. Keep components focused and modular
4. Add proper error handling
5. Write clean, readable code with comments

## 📄 License

This project is part of a Spring Boot Travel Case Study.

## 🎓 Learning Points

This project demonstrates:
- ✅ Modern React patterns (hooks, context, composition)
- ✅ TypeScript best practices
- ✅ Responsive UI design
- ✅ API integration and error handling
- ✅ State management patterns
- ✅ Form handling and validation
- ✅ Role-based access control
- ✅ Professional code organization

---

**Made with ❤️ for Travel Management**