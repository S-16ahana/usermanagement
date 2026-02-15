export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export type UserFormData = Omit<User, "id" | "createdAt" | "updatedAt">;
