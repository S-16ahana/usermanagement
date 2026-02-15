# CRUD User Management Application

A production-ready React + TypeScript CRUD application for managing users with clean architecture, configuration-driven forms, and a mock REST API via json-server.

## Tech Stack

- **React 18** (Vite)
- **TypeScript**
- **Axios** — HTTP client with interceptors
- **React Hook Form** + **Zod** — form state & validation
- **shadcn/ui** + **Tailwind CSS** — UI components & styling
- **json-server** — mock REST API

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the mock API server (port 5000)
npx json-server --watch db.json --port 5000

# 3. Start the dev server (in a separate terminal)
npm run dev
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint      | Description       |
|--------|---------------|-------------------|
| GET    | /users        | Fetch all users   |
| GET    | /users/:id    | Fetch single user |
| POST   | /users        | Create user       |
| PUT    | /users/:id    | Update user       |
| DELETE | /users/:id    | Delete user       |

## Project Structure

```
src/
  api/
    axiosInstance.ts      # Configured Axios instance
    userService.ts        # CRUD service functions
  components/
    UserForm.tsx          # Configuration-driven form
    UserTable.tsx         # User list table
    ConfirmDialog.tsx     # Delete confirmation dialog
  config/
    userFormFields.ts     # Dynamic form field definitions
  hooks/
    useUsers.ts           # Custom hook for state & CRUD
  types/
    user.ts               # TypeScript interfaces
  utils/
    validationSchema.ts   # Zod validation schema
```

## Adding New Fields (Extensibility)

To add a new field (e.g., `address`), only 3 files need changes — **no UI code modifications**:

### 1. Update field config (`src/config/userFormFields.ts`)
```ts
{ name: "address", label: "Address", type: "text", placeholder: "Enter address" }
```

### 2. Update TypeScript interface (`src/types/user.ts`)
```ts
export interface User {
  // ... existing fields
  address: string;
}
```

### 3. Update Zod schema (`src/utils/validationSchema.ts`)
```ts
address: z.string().trim().nonempty({ message: "Address is required" })
```

The form and table will automatically render the new field.

## Deployment

### Vercel / Netlify

1. Push the repo to GitHub
2. Connect to Vercel or Netlify
3. Set build command: `npm run build`
4. Set output directory: `dist`

### Switching API URL for Production

Update the `baseURL` in `src/api/axiosInstance.ts` or use an environment variable:

```ts
baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000"
```

Then set `VITE_API_URL` in your deployment environment.

## Design Decisions

- **Configuration-driven form** — adding fields requires zero UI changes
- **Custom hook pattern** — separates data logic from presentation
- **Service layer** — all API calls centralized, easy to swap backends
- **Axios interceptors** — centralized error handling
- **shadcn/ui** — accessible, composable components with Tailwind
