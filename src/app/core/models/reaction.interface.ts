export type ReactionType = 'like' | 'heart' | 'laugh' | 'idea' | 'sad';
export type ReactionTargetType = 'blog' | 'comment';

export interface IReaction {
  id: string;
  userId: string;
  targetId: string;
  targetType: ReactionTargetType;
  type: ReactionType;
  createdAt: string;
}
