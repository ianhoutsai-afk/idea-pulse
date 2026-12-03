export type Category =
  | '功能許願'
  | '設計優化'
  | '活動企劃'
  | '問題回報'
  | '其他想法';

export type IdeaStatus = '收集意見中' | '評估中' | '規劃中' | '已實現';

export type CommentStance = '支持' | '建議' | '疑問' | '顧慮';

export type SortOption = 'top' | 'new' | 'discussed';

export interface IdeaComment {
  id: string;
  author: string;
  stance: CommentStance;
  content: string;
  createdAt: number;
  likes: number;
  isOwn?: boolean;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: Category;
  status: IdeaStatus;
  author: string;
  votes: number;
  createdAt: number;
  comments: IdeaComment[];
  isOwn?: boolean;
}

export interface BoardSnapshot {
  version: number;
  exportedAt: number;
  ideas: Idea[];
}
