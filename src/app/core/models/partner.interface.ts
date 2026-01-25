export interface IPartnerLogo {
  publicId: string;
  url: string;
  width: number;
  height: number;
  storageType: 'CLOUDINARY' | 'LOCAL';
  localPath?: string;
}

export type PartnerStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
export type PartnershipLevel = 'PREMIUM' | 'STANDARD' | 'BASIC';

export interface IPartner {
  id: string;
  name: string;
  description: string;
  logo?: IPartnerLogo;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  partnershipLevel?: PartnershipLevel;
  status?: PartnerStatus;
  featured?: boolean;
  sortOrder?: number;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
