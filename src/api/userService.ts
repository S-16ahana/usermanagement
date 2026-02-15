import axiosInstance from "./axiosInstance";
import type { User, UserFormData } from "@/types/user";

const ENDPOINT = "/users";

export const userService = {
  async getAll(): Promise<User[]> {
    const { data } = await axiosInstance.get<User[]>(ENDPOINT);
    return data;
  },

  async getById(id: string): Promise<User> {
    const { data } = await axiosInstance.get<User>(`${ENDPOINT}/${id}`);
    return data;
  },

  async create(userData: UserFormData): Promise<User> {
    const now = new Date().toISOString();
    const payload = {
      ...userData,
      createdAt: now,
      updatedAt: now,
    };
    const { data } = await axiosInstance.post<User>(ENDPOINT, payload);
    return data;
  },

  async update(id: string, userData: UserFormData): Promise<User> {
    const payload = {
      ...userData,
      updatedAt: new Date().toISOString(),
    };
    const { data } = await axiosInstance.put<User>(
      `${ENDPOINT}/${id}`,
      payload
    );
    return data;
  },

  async remove(id: string): Promise<void> {
    await axiosInstance.delete(`${ENDPOINT}/${id}`);
  },
};
