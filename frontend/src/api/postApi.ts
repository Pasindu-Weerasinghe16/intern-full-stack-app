import api from './axiosInstance';

export interface Post {
  _id: string;
  name: string;
  discription: string;
  age: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostPayload {
  name: string;
  discription: string;
  age: number;
}

export interface UpdatePostPayload {
  name?: string;
  discription?: string;
  age?: number;
}

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get('/posts/getPosts');
  return data;
}

export async function createPost(payload: CreatePostPayload): Promise<Post> {
  const { data } = await api.post('/posts/create', payload);
  return data;
}

export async function updatePost(id: string, payload: UpdatePostPayload): Promise<{ message: string; post: Post }> {
  const { data } = await api.patch(`/posts/update/${id}`, payload);
  return data;
}
