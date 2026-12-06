export interface CrochetProduct {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
  yarn_type: string;
  dimensions: string;
  image_url: string;
  badge: string;
  is_featured: boolean;
  in_stock: boolean;
  created_at?: string;
}

export interface AdminUser {
  email: string;
  role: 'admin';
}

export const CATEGORIES = [
  'All',
  'Apparel & Cardigans',
  'Bags & Totes',
  'Amigurumi & Plushies',
  'Floral & Gifts',
  'Home Decor',
  'Custom Crochet',
] as const;

