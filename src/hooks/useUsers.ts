import { useState, useEffect, useCallback } from "react";
import { userService } from "@/api/userService";
import type { User, UserFormData } from "@/types/user";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch users";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = async (userData: UserFormData): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await userService.create(userData);
      await fetchUsers();
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create user";
      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (id: string, userData: UserFormData): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await userService.update(id, userData);
      await fetchUsers();
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update user";
      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      await userService.remove(id);
      await fetchUsers();
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete user";
      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
