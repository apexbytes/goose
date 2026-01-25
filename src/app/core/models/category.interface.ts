export interface ICategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | null;
  createdAt: string; // ISO Date
  updatedAt: string; // ISO Date
}
