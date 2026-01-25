export type TestimonialStatus = 'PENDING' | 'PUBLISHED' | 'REJECTED' | 'DRAFT';

export interface ITestimonialUser {
  firstName: string;
  lastName: string;
  avatar: string | null;
}

export interface ITestimonialImage {
  url: string;
  public_id: string;
  [key: string]: any;
}

export interface ITestimonial {
  id: string;
  name: string;
  userId: string;
  message: string;
  rating: number;
  designation?: string;
  company?: string;
  status: TestimonialStatus;
  image?: ITestimonialImage | null;
  user?: ITestimonialUser;
  createdAt: string;
  updatedAt: string;
}
