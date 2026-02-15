

# CRUD User Management Application

## Overview
A production-ready React + TypeScript CRUD application for managing users, with a clean architecture separating API, hooks, and UI layers. Uses json-server as a mock REST API on port 5000. The preview in Lovable won't connect to json-server, but the code will be fully functional when run locally after export.

---

## Architecture & Data Flow

**Layers:**
1. **Axios Instance** (`src/api/axiosInstance.ts`) — configured base URL (`http://localhost:5000`), response/error interceptors
2. **Service Layer** (`src/api/userService.ts`) — all CRUD calls (getAll, getById, create, update, delete)
3. **Custom Hook** (`src/hooks/useUsers.ts`) — manages loading, error, users state, and exposes CRUD operations with auto-refetch
4. **UI Components** — consume the hook only, never call API directly

**Data Model (User):**
- `id`, `firstName`, `lastName`, `phone`, `email`, `createdAt`, `updatedAt`
- Auto-generated timestamps on create/update

---

## Pages & Components

### 1. Main Page (`src/pages/Index.tsx`)
- Centered container with a heading "User Management"
- Contains the UserForm and UserTable components stacked vertically
- Snackbar/toast notifications for success and error feedback

### 2. User Form (`src/components/UserForm.tsx`)
- **Configuration-driven** — renders fields dynamically from `src/config/userFormFields.ts`
- Card-based layout using shadcn Card component
- React Hook Form + Zod validation (all fields required, email format, phone exactly 10 digits)
- Inline validation errors under each field
- Two modes: **Create** and **Edit** (toggled when user clicks Edit in table)
- Submit button disabled while loading; form resets after successful submission
- Cancel button in edit mode to return to create mode

### 3. User Table (`src/components/UserTable.tsx`)
- shadcn Table showing: First Name, Last Name, Phone, Email, Created At (formatted), Actions
- Action buttons: Edit (pencil icon) and Delete (trash icon)
- Loading spinner overlay when fetching
- Empty state message when no users exist

### 4. Confirm Dialog (`src/components/ConfirmDialog.tsx`)
- shadcn AlertDialog for delete confirmation
- "Are you sure?" message with Cancel and Confirm buttons

---

## Configuration & Extensibility

### Field Config (`src/config/userFormFields.ts`)
Array of field definitions with `name`, `label`, `type`, and `placeholder`. To add a new field:
1. Add entry to field config
2. Update User interface in `src/types/user.ts`
3. Update Zod schema in `src/utils/validationSchema.ts`

No UI code changes needed.

---

## Validation (`src/utils/validationSchema.ts`)
- Zod schema: all fields required, email valid format, phone exactly 10 digits
- Integrated with React Hook Form via `@hookform/resolvers`

---

## Error Handling
- Axios interceptor for centralized error logging
- try/catch in all async operations in the hook
- User-friendly toast messages for errors
- No silent failures

---

## Files to Create

| File | Purpose |
|------|---------|
| `db.json` | json-server database with sample users |
| `src/api/axiosInstance.ts` | Configured Axios instance |
| `src/api/userService.ts` | CRUD service functions |
| `src/types/user.ts` | User interface & form types |
| `src/config/userFormFields.ts` | Dynamic form field configuration |
| `src/utils/validationSchema.ts` | Zod validation schema |
| `src/hooks/useUsers.ts` | Custom hook for state & CRUD |
| `src/components/UserForm.tsx` | Config-driven form component |
| `src/components/UserTable.tsx` | User list table |
| `src/components/ConfirmDialog.tsx` | Delete confirmation dialog |
| `src/pages/Index.tsx` | Main page composing form + table |
| `README.md` | Setup, usage, extensibility guide |

**Dependencies to add:** `axios`, `json-server`

**Package.json script:** `"server": "json-server --watch db.json --port 5000"`

