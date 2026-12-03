import { FormEvent, useState } from 'react';
import {
  ChevronUp,
  MessageSquarePlus,
  ThumbsUp,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  STANCES,
  STANCE_CLASS_MAP,
  STATUSES,
  STATUS_CLASS_MAP,
} from '../constants';
import { CommentStance, Idea, IdeaStatus } from '../types';
import { formatRelativeTime } from '../utils/storage';

interface IdeaModalProps {
  idea: Idea;
  hasVoted: boolean;
  likedCommentIds: Set<string>;
  defaultAuthor: string;
  onClose: () => void;
  onToggleVote: (id: string) => void;
  onChangeStatus: (id: string, status: IdeaStatus) => void;
  onAddComment: (
    ideaId: string,
    author: string,
    stance: CommentStance,
    content: string,
  ) => void;
  onToggleCommentLike: (ideaId: string, commentId: string) => void;
  onDeleteComment: (ideaId: string, commentId: string) => void;
}

export function IdeaModal({
  idea,
  hasVoted,
  likedCommentIds,
  defaultAuthor,
  onClose,
  onToggleVote,
  onChangeStatus,
  onAddComment,
  onToggleCommentLike,
  onDeleteComment,
}: IdeaModalProps) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [stance, setStance] = useState<CommentStance>('支持');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) {
      setError('請先輸入你的意見內容');
      return;
    }
    onAddComment(
      idea.id,
      author.trim() || '匿名訪客',
      stance,
      trimmed,
    );
    setContent('');
    setError('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card detail-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="idea-meta-top">
            <span className="category-badge">{idea.category}</span>
            <select
              aria-label="調整提案進度狀態"
              className={`status-badge status-select-inline ${STATUS_CLASS_MAP[idea.status]}`}
              value={idea.status}
              onChange={(e) =>
                onChangeStatus(idea.id, e.target.value as IdeaStatus)
              }
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="關閉視窗"
          >
            <X size={20} />
          </button>
        </div>

        <div className="detail-top">
          <button
            type="button"
            className={`vote-box large ${hasVoted ? 'voted' : ''}`}
            onClick={() => onToggleVote(idea.id)}
            aria-pressed={hasVoted}
          >
            <ChevronUp size={22} strokeWidth={2.5} />
            <span className="vote-count">{idea.votes}</span>
            <span className="vote-label">{hasVoted ? '已投' : '投票'}</span>
          </button>

          <div className="detail-copy">
            <h2 id="detail-modal-title">{idea.title}</h2>
            <div className="author-info">
              <User size={14} />
              <span>{idea.author}</span>
              <span className="dot">·</span>
              <span>{formatRelativeTime(idea.createdAt)}</span>
            </div>
            <p className="detail-description">{idea.description}</p>
          </div>
        </div>

        <div className="comments-section">
          <h3>意見交流（{idea.comments.length}）</h3>

          <form className="comment-form" onSubmit={handleSubmit}>
            <div className="comment-form-row">
              <div className="stance-selector" role="group" aria-label="選擇立場">
                {STANCES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className={`stance-btn ${
                      stance === item.value ? 'active' : ''
                    } ${STANCE_CLASS_MAP[item.value]}`}
                    onClick={() => setStance(item.value)}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                className="comment-author-input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="你的暱稱（選填）"
                maxLength={24}
              />
            </div>

            <textarea
              rows={3}
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (error) setError('');
              }}
              placeholder="分享你對這個點子的想法、補強建議或潛在疑問..."
              maxLength={500}
            />

            {error && <p className="form-error">{error}</p>}

            <div className="comment-form-footer">
              <span className="char-count">{content.length}/500</span>
              <button type="submit" className="primary-btn small">
                <MessageSquarePlus size={16} />
                <span>送出意見</span>
              </button>
            </div>
          </form>

          <div className="comment-list">
            {idea.comments.length === 0 ? (
              <div className="empty-comments">
                還沒有人發表意見，成為第一個分享想法的人吧！
              </div>
            ) : (
              idea.comments.map((comment) => {
                const liked = likedCommentIds.has(comment.id);
                const stanceMeta = STANCES.find(
                  (s) => s.value === comment.stance,
                );
                return (
                  <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                      <div className="comment-author-wrap">
                        <span className="comment-author">{comment.author}</span>
                        <span
                          className={`stance-tag ${STANCE_CLASS_MAP[comment.stance]}`}
                        >
                          {stanceMeta?.emoji} {comment.stance}
                        </span>
                        <span className="comment-time">
                          {formatRelativeTime(comment.createdAt)}
                        </span>
                      </div>

                      <div className="comment-actions">
                        <button
                          type="button"
                          className={`like-btn ${liked ? 'liked' : ''}`}
                          onClick={() =>
                            onToggleCommentLike(idea.id, comment.id)
                          }
                          aria-pressed={liked}
                        >
                          <ThumbsUp size={13} />
                          <span>{comment.likes}</span>
                        </button>
                        {comment.isOwn && (
                          <button
                            type="button"
                            className="delete-icon-btn"
                            title="刪除留言"
                            onClick={() =>
                              onDeleteComment(idea.id, comment.id)
                            }
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="comment-content">{comment.content}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
