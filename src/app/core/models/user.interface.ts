export interface Avatar {
  url: string;
  public_id: string;
}

export interface SocialLinks {
  website?: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
  linkedIn?: string;
  github?: string;
}

export type UserRole = 'SUPERADMIN' | 'ADMIN' | 'DEVELOPER' | 'MODERATOR' | 'SUPPORT' | 'SUBSCRIBER';

export interface Role {
  id: number;
  name: UserRole;
  description?: string;
  type?: string;
  createdAt?: string;
  updatedAt?: string;
  permissions?: any[];
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  companyName?: string | null;
  mobileNumber?: string;
  bio?: string;
  city?: string;
  country?: string;
  avatar?: Avatar;
  status: 'ACTIVE' | 'INACTIVE' | 'BLOCKED';
  isOnline: boolean;
  socialLinks?: SocialLinks;
  lastActive?: string; // ISO Date string
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  mfaEnabled: boolean;
  emailVerified: boolean;
  roles: Role[];
}
