import {ReactionType} from '@app/core/models/reaction.interface';

export interface IComment {
  id: string;
  content: string;
  userId: string;
  blogId: string;
  parentId?: string | null;
  depth?: number;

  status: 'PUBLISHED' | 'DELETED' | 'SPAM' | 'ARCHIVED' | string;
  isEdited?: boolean;
  editedAt?: string;

  reactions?: Record<string, number>;
  likesCount?: number;
  userReaction?: ReactionType | null;

  createdAt: string;
  updatedAt?: string;

  user: {
    id?: string;
    username: string;
    firstName?: string;
    lastName?: string;
    avatar?: {
      url: string;
      public_id: string;
    };
  };

  replies?: IComment[];
  replyCount?: number;
}
