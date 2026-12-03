import { FormEvent, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { Category } from '../types';

interface NewIdeaModalProps {
  defaultAuthor: string;
  onClose: () => void;
  onCreate: (payload: {
    title: string;
    description: string;
    category: Category;
    author: string;
  }) => void;
}

export function NewIdeaModal({
  defaultAuthor,
  onClose,
  onCreate,
}: NewIdeaModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('功能許願');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState(defaultAuthor);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('請輸入點子標題');
      return;
    }
    if (!description.trim()) {
      setError('請簡要說明你的點子內容');
      return;
    }
    onCreate({
      title: title.trim(),
      description: description.trim(),
      category,
      author: author.trim() || '匿名訪客',
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-idea-title"
      onClick={onClose}
    >
      <div className="modal-card new-idea-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Sparkles size={19} className="accent-icon" />
            <h2 id="new-idea-title">提出一個新點子</h2>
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

        <form className="idea-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="idea-title-input">點子標題 *</label>
            <input
              id="idea-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="例如：新增匿名投票排行榜或週末主題討論"
              maxLength={80}
              autoFocus
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="idea-category-select">分類標籤</label>
              <select
                id="idea-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="idea-author-input">你的暱稱</label>
              <input
                id="idea-author-input"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="匿名訪客"
                maxLength={24}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="idea-desc-input">詳細說明 *</label>
            <textarea
              id="idea-desc-input"
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (error) setError('');
              }}
              placeholder="說明你想解決的問題、期待的做法，或能帶來什麼幫助..."
              maxLength={800}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="primary-btn">
              發布點子
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
