import { ChevronUp, MessageSquare, Trash2, User } from 'lucide-react';
import { STATUS_CLASS_MAP } from '../constants';
import { Idea } from '../types';
import { formatRelativeTime } from '../utils/storage';

interface IdeaCardProps {
  idea: Idea;
  hasVoted: boolean;
  onToggleVote: (id: string) => void;
  onSelect: (idea: Idea) => void;
  onDelete?: (id: string) => void;
}

export function IdeaCard({
  idea,
  hasVoted,
  onToggleVote,
  onSelect,
  onDelete,
}: IdeaCardProps) {
  return (
    <article
      className="idea-card"
      onClick={() => onSelect(idea)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(idea);
        }
      }}
    >
      <button
        type="button"
        className={`vote-box ${hasVoted ? 'voted' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleVote(idea.id);
        }}
        aria-pressed={hasVoted}
        aria-label={hasVoted ? `取消投票 ${idea.title}` : `投票支持 ${idea.title}`}
      >
        <ChevronUp size={20} strokeWidth={2.5} />
        <span className="vote-count">{idea.votes}</span>
      </button>

      <div className="idea-body">
        <div className="idea-meta-top">
          <span className="category-badge">{idea.category}</span>
          <span className={`status-badge ${STATUS_CLASS_MAP[idea.status]}`}>
            {idea.status}
          </span>
          {idea.isOwn && <span className="own-badge">我的提案</span>}
        </div>

        <h2 className="idea-title">{idea.title}</h2>
        <p className="idea-desc">{idea.description}</p>

        <div className="idea-meta-bottom">
          <div className="author-info">
            <User size={14} />
            <span>{idea.author}</span>
            <span className="dot">·</span>
            <span>{formatRelativeTime(idea.createdAt)}</span>
          </div>

          <div className="idea-actions-right">
            <span className="comment-count">
              <MessageSquare size={15} />
              <span>{idea.comments.length} 則意見</span>
            </span>

            {idea.isOwn && onDelete && (
              <button
                type="button"
                className="delete-icon-btn"
                title="刪除我的提案"
                aria-label="刪除提案"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(idea.id);
                }}
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
