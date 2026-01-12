# E-Commerce Project - Quick Start Guide

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- NestJS backend running on `http://localhost:3000`

### Installation Steps

1. **Navigate to the frontend directory:**
```bash
cd project_backend/project_frontend/project-e_commerce
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to `http://localhost:3001` (or the port shown in terminal)

## 📋 Testing the Features

### 1. Test Authentication (Validation & API Call #8)
1. Go to `/register`
2. Try submitting with invalid data to see validation errors:
   - Email: test@example.com
   - Password: Test123 (must have uppercase and number)
   - Name: John Doe
3. Register successfully
4. Go to `/login` and login with credentials

### 2. Test Protected Dashboard (API Call #9)
1. After login, navigate to `/dashboard`
2. See your user profile fetched from backend
3. Try logging out and accessing `/dashboard` - you'll be redirected to login

### 3. Test Product Listing (API Call #10 - CSR)
1. Navigate to `/shop`
2. Products are fetched using Axios on client-side
3. Filter by category (All, Electronics, Fashion, etc.)
4. Click "View Details" on any product

### 4. Test Dynamic Product Page (API Call #10 - SSR)
1. From shop page, click on a product
2. URL will be `/shop/[id]` (e.g., `/shop/1`)
3. Product details rendered on server-side
4. See loading state while navigating

### 5. Test User Management (API Calls #1, #2, #3, #4)
1. Navigate to `/users`
2. Click filters:
   - "All Users" - Fetches all users (API Call #1)
   - "Inactive Users" - Fetches inactive users (API Call #3)
   - "Users 40+" - Fetches users older than 40 (API Call #4)
3. Click "View Details" on any user
4. Dynamic route `/users/[id]` shows user details (API Call #2 - SSR)

### 6. Test Admin Management (API Calls #5, #6, #7)
1. Navigate to `/admins`
2. Toggle "Show active admins only" (API Call #6)
3. Search for an admin by name (API Call #7)
4. Default view shows paginated admins (API Call #5)

### 7. Test Routing Features

**Folder-based routing:**
- `/` - Home page
- `/shop` - Shop listing
- `/login` - Login page
- `/register` - Register page
- `/dashboard` - Dashboard
- `/users` - Users listing
- `/admins` - Admins listing

**Dynamic routing:**
- `/users/[id]` - User details (SSR)
- `/shop/[id]` - Product details (SSR)

**Loading states:**
- Navigate between pages to see loading spinners
- Files: `loading.tsx` in various folders

**Not found:**
- Navigate to `/invalid-route` to see custom 404 page
- File: `app/not-found.tsx`

### 8. Test Form Validation

**Login validation:**
- Invalid email format
- Password less than 6 characters

**Register validation:**
- Name too short (< 2 characters)
- Invalid email
- Password without uppercase or number
- Invalid age (< 13 or > 120)

### 9. Test Layout & Components

**Navbar:**
- Shows different links based on authentication
- Displays user name when logged in
- Has logout button when authenticated

**Footer:**
- Visible on all pages at bottom
- Contains links and information

**Loading states:**
- Navigate quickly between pages to see loading spinners

**Dark mode:**
- Automatically adapts to system preference
- All components support dark mode

## 📊 API Calls Summary

All 10+ Axios data fetching operations are implemented:

| # | Endpoint | Page | Type | Description |
|---|----------|------|------|-------------|
| 1 | `/users` | users/page.tsx | CSR | Get all users |
| 2 | `/users/:id` | users/[id]/page.tsx | SSR | Get user details |
| 3 | `/users/inactive` | users/page.tsx | CSR | Get inactive users |
| 4 | `/users/older-than-40` | users/page.tsx | CSR | Get users 40+ |
| 5 | `/admin?page=1&limit=50` | admins/page.tsx | CSR | Get paginated admins |
| 6 | `/admin/active` | admins/page.tsx | CSR | Get active admins |
| 7 | `/admin/search/by-name?name=X` | admins/page.tsx | CSR | Search admins |
| 8 | `/auth/login` | login/page.tsx | CSR | User login |
| 9 | `/auth/profile` | dashboard/page.tsx | CSR | Get user profile |
| 10 | Mock Products | shop pages | SSR/CSR | Product catalog |

## ✅ All Requirements Met

✓ **5+ Axios Data Fetching** - Implemented 10 different API calls
✓ **CSR & SSR** - Both client and server-side rendering used appropriately
✓ **Proper Layout** - Navbar, Footer, multiple reusable components
✓ **Components & CSS** - 7+ components with Tailwind CSS and dark mode
✓ **Folder-based Routing** - 8+ routes
✓ **Dynamic Routing** - 2 dynamic routes ([id] params)
✓ **Loading States** - 6 loading.tsx files
✓ **Not Found Page** - Custom 404 page
✓ **Data Validation** - Zod schemas with real-time validation
✓ **Authentication** - JWT-based auth with protected routes

## 🔧 Troubleshooting

### Backend Connection Issues
If you get "Cannot connect to server":
1. Make sure NestJS backend is running on `http://localhost:3000`
2. Check `lib/api.ts` for correct baseURL
3. Ensure CORS is enabled in backend

### Authentication Issues
If authentication doesn't persist:
1. Check browser console for errors
2. Clear localStorage and try again
3. Ensure JWT token is being saved correctly

### Styling Issues
If styles don't load:
1. Make sure Tailwind CSS is properly configured
2. Check `tailwind.config.js` and `postcss.config.mjs`
3. Restart dev server

## 📁 Key Files to Review

- `lib/services/` - All API service files
- `lib/context/AuthContext.tsx` - Authentication context
- `app/**/schema.ts` - Validation schemas
- `app/**/loading.tsx` - Loading states
- `app/not-found.tsx` - 404 page
- `components/` - Reusable components
- `IMPLEMENTATION_SUMMARY.md` - Detailed documentation
