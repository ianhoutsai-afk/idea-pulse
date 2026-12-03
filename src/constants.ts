import { Category, CommentStance, IdeaStatus } from './types';

export const CATEGORIES: Category[] = [
  '功能許願',
  '設計優化',
  '活動企劃',
  '問題回報',
  '其他想法',
];

export const STATUSES: IdeaStatus[] = [
  '收集意見中',
  '評估中',
  '規劃中',
  '已實現',
];

export const STANCES: { value: CommentStance; emoji: string; label: string }[] = [
  { value: '支持', emoji: '👍', label: '支持' },
  { value: '建議', emoji: '💡', label: '建議' },
  { value: '疑問', emoji: '🤔', label: '疑問' },
  { value: '顧慮', emoji: '⚠️', label: '顧慮' },
];

export const STATUS_CLASS_MAP: Record<IdeaStatus, string> = {
  收集意見中: 'status-open',
  評估中: 'status-review',
  規劃中: 'status-planned',
  已實現: 'status-done',
};

export const STANCE_CLASS_MAP: Record<CommentStance, string> = {
  支持: 'stance-support',
  建議: 'stance-suggest',
  疑問: 'stance-question',
  顧慮: 'stance-concern',
};
