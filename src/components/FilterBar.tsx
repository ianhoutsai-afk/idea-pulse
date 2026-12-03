import { Flame, MessageSquare, Search, Sparkles, X } from 'lucide-react';
import { CATEGORIES, STATUSES } from '../constants';
import { Category, IdeaStatus, SortOption } from '../types';

interface FilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  selectedCategory: Category | '全部';
  onCategoryChange: (val: Category | '全部') => void;
  selectedStatus: IdeaStatus | '全部';
  onStatusChange: (val: IdeaStatus | '全部') => void;
}

export function FilterBar({
  search,
  onSearchChange,
  sortBy,
  onSortChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
}: FilterBarProps) {
  return (
    <section className="filter-panel" aria-label="搜尋與篩選">
      <div className="filter-top-row">
        <div className="search-box">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜尋點子標題、內容或提案人..."
            aria-label="搜尋點子"
          />
          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => onSearchChange('')}
              aria-label="清除搜尋"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="sort-tabs" role="tablist" aria-label="排序方式">
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'top'}
            className={`sort-tab ${sortBy === 'top' ? 'active' : ''}`}
            onClick={() => onSortChange('top')}
          >
            <Flame size={15} />
            <span>最多投票</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'new'}
            className={`sort-tab ${sortBy === 'new' ? 'active' : ''}`}
            onClick={() => onSortChange('new')}
          >
            <Sparkles size={15} />
            <span>最新提出</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={sortBy === 'discussed'}
            className={`sort-tab ${sortBy === 'discussed' ? 'active' : ''}`}
            onClick={() => onSortChange('discussed')}
          >
            <MessageSquare size={15} />
            <span>最多討論</span>
          </button>
        </div>
      </div>

      <div className="filter-bottom-row">
        <div className="pill-group" role="group" aria-label="分類篩選">
          <button
            type="button"
            className={`filter-pill ${selectedCategory === '全部' ? 'active' : ''}`}
            onClick={() => onCategoryChange('全部')}
          >
            全部分類
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="status-select-wrap">
          <label htmlFor="status-filter" className="sr-only">
            狀態篩選
          </label>
          <select
            id="status-filter"
            className="status-select"
            value={selectedStatus}
            onChange={(e) =>
              onStatusChange(e.target.value as IdeaStatus | '全部')
            }
          >
            <option value="全部">所有進度狀態</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
