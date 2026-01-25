import {User} from '@app/core/models/user.interface';

export type RatingTargetType = 'directory_entry' | 'website';

export interface IRating {
  id: string;
  userId: string;
  targetId: string;
  targetType: RatingTargetType;
  score: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
  user?: Partial<User>;
}

export interface IRatingSummary {
  average: number;
  count: number;
  breakdown: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export interface IRatingResponse {
  message: string;
  data?: IRating;
}

export interface IGetRatingsResponse {
  message: string;
  summary: IRatingSummary;
  ratings: IRating[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    limit: number;
  };
}
