import type { AdminUser, CrochetProduct } from './types';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'yarn_handiwork_admin_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function fetchProducts(params?: { category?: string; q?: string }): Promise<CrochetProduct[]> {
  const search = new URLSearchParams();
  if (params?.category && params.category !== 'All') {
    search.set('category', params.category);
  }
  if (params?.q?.trim()) {
    search.set('q', params.q.trim());
  }
  const qs = search.toString() ? `?${search.toString()}` : '';
  const data = await request<{ products: CrochetProduct[] }>(`/api/products${qs}`);
  return data.products;
}

export async function loginAdmin(email: string, password: string): Promise<{ token: string; admin: AdminUser }> {
  return request<{ token: string; admin: AdminUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchCurrentAdmin(): Promise<AdminUser> {
  const data = await request<{ admin: AdminUser }>('/api/auth/me');
  return data.admin;
}

export async function createProductApi(
  payload: Omit<CrochetProduct, 'id' | 'created_at'>
): Promise<CrochetProduct> {
  const data = await request<{ product: CrochetProduct }>('/api/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return data.product;
}

export async function updateProductApi(
  id: number,
  payload: Partial<Omit<CrochetProduct, 'id' | 'created_at'>>
): Promise<CrochetProduct> {
  const data = await request<{ product: CrochetProduct }>(`/api/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return data.product;
}

export async function deleteProductApi(id: number): Promise<void> {
  await request<{ ok: boolean }>(`/api/products/${id}`, {
    method: 'DELETE',
  });
}

