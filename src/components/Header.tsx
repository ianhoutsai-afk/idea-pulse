import { useRef, useState } from 'react';
import {
  Download,
  Lightbulb,
  Moon,
  Plus,
  RotateCcw,
  Settings2,
  Sun,
  Upload,
} from 'lucide-react';

interface HeaderProps {
  totalIdeas: number;
  totalVotes: number;
  totalComments: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenNewIdea: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
}

export function Header({
  totalIdeas,
  totalVotes,
  totalComments,
  theme,
  onToggleTheme,
  onOpenNewIdea,
  onExport,
  onImport,
  onReset,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="hero-header">
      <div className="container">
        <nav className="topbar">
          <div className="brand">
            <div className="brand-icon" aria-hidden="true">
              <Lightbulb size={20} strokeWidth={2.2} />
            </div>
            <div>
              <span className="brand-name">IdeaPulse</span>
              <span className="brand-tag">靈感投票與意見交流板</span>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              title={theme === 'dark' ? '切換為淺色模式' : '切換為深色模式'}
              aria-label="切換主題"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="dropdown-wrap">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                title="資料匯出與管理"
                aria-label="資料管理選單"
              >
                <Settings2 size={18} />
              </button>
              {menuOpen && (
                <>
                  <div
                    className="dropdown-backdrop"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="dropdown-menu" role="menu">
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        onExport();
                      }}
                    >
                      <Download size={15} />
                      匯出提案資料 (JSON)
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setMenuOpen(false);
                        fileInputRef.current?.click();
                      }}
                    >
                      <Upload size={15} />
                      匯入提案資料 (JSON)
                    </button>
                    <div className="dropdown-divider" />
                    <button
                      type="button"
                      className="dropdown-item danger"
                      onClick={() => {
                        setMenuOpen(false);
                        onReset();
                      }}
                    >
                      <RotateCcw size={15} />
                      重設為預設範例
                    </button>
                  </div>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImport(file);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            <button
              type="button"
              className="primary-btn"
              onClick={onOpenNewIdea}
            >
              <Plus size={18} />
              <span>提出新點子</span>
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <h1>集思廣益，讓好點子被看見</h1>
            <p>
              提出你的創意與建議、為支持的想法投下一票，並透過立場標籤清楚表達你的看法與討論。
            </p>
          </div>

          <div className="stats-grid" aria-label="平台統計">
            <div className="stat-card">
              <span className="stat-value">{totalIdeas}</span>
              <span className="stat-label">個提案點子</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{totalVotes}</span>
              <span className="stat-label">累積投票數</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{totalComments}</span>
              <span className="stat-label">則意見交流</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
