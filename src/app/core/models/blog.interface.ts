import {ReactionType} from '@app/core/models/reaction.interface';

export interface CloudinaryImage {
  url: string;
  public_id: string;
}

export interface IBlog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  description?: string;
  banner?: CloudinaryImage;
  coverImage?: string;
  authorId: string;
  author?: {
    username: string;
    avatar?: CloudinaryImage | string;
    firstName?: string;
    lastName?: string;
  };
  category_id?: string;
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  featured: boolean;
  publishedAt?: string;
  viewsCount: number;
  commentsCount: number;
  reactions?: Record<string, number>;
  userReaction?: ReactionType | null;
  tags?: string[];
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}
