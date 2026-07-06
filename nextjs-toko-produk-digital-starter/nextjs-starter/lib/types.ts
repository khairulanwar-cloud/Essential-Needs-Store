export type ProductStatus = "active" | "inactive" | "sold_out";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  comparePrice?: number;
  shortDescription?: string;
  description: string;
  imageUrl: string;
  galleryUrls: string[];
  scalevLink: string;
  status: ProductStatus;
  isFeatured: boolean;
  isNewArrival: boolean;
  createdAt?: string;
  whatsIncluded: string[];
  specifications: { key: string; value: string }[];
  videoUrl?: string;
  downloadUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl?: string;
  rating: number;
  content: string;
  isFeatured: boolean;
  status: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  status: string;
}
