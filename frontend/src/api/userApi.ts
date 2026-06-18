import api from './axiosInstance';

export interface User {
  id: string;
  email: string;
  username: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export async function registerUser(payload: RegisterPayload): Promise<{ message: string; user: User }> {
  const { data } = await api.post('/users/register', payload);
  return data;
}

export async function loginUser(payload: LoginPayload): Promise<{ message: string; user: User }> {
  const { data } = await api.post('/users/login', payload);
  return data;
}

export async function logoutUser(email: string): Promise<{ message: string }> {
  const { data } = await api.post('/users/logout', { email });
  return data;
}

export async function deleteUser(id: string): Promise<{ message: string }> {
  const { data } = await api.delete(`/users/delete/${id}`);
  return data;
}
