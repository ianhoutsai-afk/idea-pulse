import { useEffect, useMemo, useState } from 'react';
import { Info, Lightbulb, Plus } from 'lucide-react';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { IdeaCard } from './components/IdeaCard';
import { IdeaModal } from './components/IdeaModal';
import { NewIdeaModal } from './components/NewIdeaModal';
import {
  Category,
  CommentStance,
  Idea,
  IdeaStatus,
  SortOption,
} from './types';
import {
  exportBoardSnapshot,
  loadAuthorName,
  loadIdeas,
  loadLikedCommentIds,
  loadTheme,
  loadVotedIds,
  parseBoardSnapshot,
  resetBoardData,
  saveAuthorName,
  saveIdeas,
  saveLikedCommentIds,
  saveTheme,
  saveVotedIds,
} from './utils/storage';

export default function App() {
  const [ideas, setIdeas] = useState<Idea[]>(loadIdeas);
  const [votedIds, setVotedIds] = useState<Set<string>>(loadVotedIds);
  const [likedCommentIds, setLikedCommentIds] = useState<Set<string>>(
    loadLikedCommentIds,
  );
  const [defaultAuthor, setDefaultAuthor] = useState<string>(loadAuthorName);
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme);

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('top');
  const [selectedCategory, setSelectedCategory] = useState<Category | '全部'>(
    '全部',
  );
  const [selectedStatus, setSelectedStatus] = useState<IdeaStatus | '全部'>(
    '全部',
  );

  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveIdeas(ideas);
  }, [ideas]);

  useEffect(() => {
    saveVotedIds(votedIds);
  }, [votedIds]);

  useEffect(() => {
    saveLikedCommentIds(likedCommentIds);
  }, [likedCommentIds]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const filteredIdeas = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    const list = ideas.filter((idea) => {
      if (selectedCategory !== '全部' && idea.category !== selectedCategory) {
        return false;
      }
      if (selectedStatus !== '全部' && idea.status !== selectedStatus) {
        return false;
      }
      if (!keyword) return true;
      return (
        idea.title.toLowerCase().includes(keyword) ||
        idea.description.toLowerCase().includes(keyword) ||
        idea.author.toLowerCase().includes(keyword)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'top') {
        return b.votes - a.votes || b.createdAt - a.createdAt;
      }
      if (sortBy === 'new') {
        return b.createdAt - a.createdAt;
      }
      return b.comments.length - a.comments.length || b.votes - a.votes;
    });
  }, [ideas, search, selectedCategory, selectedStatus, sortBy]);

  const selectedIdea = useMemo(
    () => ideas.find((i) => i.id === selectedIdeaId) ?? null,
    [ideas, selectedIdeaId],
  );

  const totalVotes = useMemo(
    () => ideas.reduce((sum, item) => sum + item.votes, 0),
    [ideas],
  );

  const totalComments = useMemo(
    () => ideas.reduce((sum, item) => sum + item.comments.length, 0),
    [ideas],
  );

  const handleToggleVote = (id: string) => {
    const alreadyVoted = votedIds.has(id);
    const nextVoted = new Set(votedIds);
    if (alreadyVoted) {
      nextVoted.delete(id);
    } else {
      nextVoted.add(id);
    }
    setVotedIds(nextVoted);

    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id
          ? {
              ...idea,
              votes: Math.max(0, idea.votes + (alreadyVoted ? -1 : 1)),
            }
          : idea,
      ),
    );
  };

  const handleCreateIdea = (payload: {
    title: string;
    description: string;
    category: Category;
    author: string;
  }) => {
    const id = `idea-${Date.now()}`;
    if (payload.author && payload.author !== '匿名訪客') {
      setDefaultAuthor(payload.author);
      saveAuthorName(payload.author);
    }
    const newIdea: Idea = {
      id,
      title: payload.title,
      description: payload.description,
      category: payload.category,
      status: '收集意見中',
      author: payload.author,
      votes: 1,
      createdAt: Date.now(),
      comments: [],
      isOwn: true,
    };
    setIdeas((prev) => [newIdea, ...prev]);
    setVotedIds((prev) => new Set(prev).add(id));
    setIsNewModalOpen(false);
    setSortBy('new');
    setSelectedCategory('全部');
    setSelectedStatus('全部');
    showToast('已發布你的新點子，並自動為你投下第一票！');
  };

  const handleDeleteIdea = (id: string) => {
    setIdeas((prev) => prev.filter((item) => item.id !== id));
    if (selectedIdeaId === id) {
      setSelectedIdeaId(null);
    }
    showToast('已刪除提案');
  };

  const handleChangeStatus = (id: string, status: IdeaStatus) => {
    setIdeas((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
    showToast(`狀態已更新為「${status}」`);
  };

  const handleAddComment = (
    ideaId: string,
    author: string,
    stance: CommentStance,
    content: string,
  ) => {
    if (author && author !== '匿名訪客') {
      setDefaultAuthor(author);
      saveAuthorName(author);
    }
    const newComment = {
      id: `c-${Date.now()}`,
      author,
      stance,
      content,
      createdAt: Date.now(),
      likes: 0,
      isOwn: true,
    };
    setIdeas((prev) =>
      prev.map((item) =>
        item.id === ideaId
          ? { ...item, comments: [newComment, ...item.comments] }
          : item,
      ),
    );
    showToast('已新增你的意見！');
  };

  const handleToggleCommentLike = (ideaId: string, commentId: string) => {
    const alreadyLiked = likedCommentIds.has(commentId);
    const nextLiked = new Set(likedCommentIds);
    if (alreadyLiked) {
      nextLiked.delete(commentId);
    } else {
      nextLiked.add(commentId);
    }
    setLikedCommentIds(nextLiked);

    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              comments: idea.comments.map((c) =>
                c.id === commentId
                  ? { ...c, likes: Math.max(0, c.likes + (alreadyLiked ? -1 : 1)) }
                  : c,
              ),
            }
          : idea,
      ),
    );
  };

  const handleDeleteComment = (ideaId: string, commentId: string) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === ideaId
          ? {
              ...idea,
              comments: idea.comments.filter((c) => c.id !== commentId),
            }
          : idea,
      ),
    );
    showToast('已刪除留言');
  };

  const handleExport = () => {
    const json = exportBoardSnapshot(ideas);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ideapulse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('已匯出提案與討論 JSON 檔案');
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const imported = parseBoardSnapshot(text);
      setIdeas(imported);
      showToast(`已成功匯入 ${imported.length} 筆點子資料`);
    } catch {
      showToast('匯入失敗：請確認選擇的是有效的 JSON 備份檔');
    }
  };

  const handleReset = () => {
    const fresh = resetBoardData();
    setIdeas(fresh);
    setVotedIds(new Set());
    setLikedCommentIds(new Set());
    showToast('已重設為預設範例資料');
  };

  return (
    <div className="app-shell">
      <Header
        totalIdeas={ideas.length}
        totalVotes={totalVotes}
        totalComments={totalComments}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        onOpenNewIdea={() => setIsNewModalOpen(true)}
        onExport={handleExport}
        onImport={handleImport}
        onReset={handleReset}
      />

      <main className="container main-content">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          sortBy={sortBy}
          onSortChange={setSortBy}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
        />

        <div className="results-bar">
          <span className="results-count">
            顯示 <strong>{filteredIdeas.length}</strong> 個提案
          </span>
          <span className="storage-hint">
            <Info size={14} />
            <span>資料即時儲存於瀏覽器，支援右上角匯出 / 匯入分享</span>
          </span>
        </div>

        {filteredIdeas.length === 0 ? (
          <div className="empty-state">
            <Lightbulb size={36} className="empty-icon" />
            <h3>沒有符合條件的點子</h3>
            <p>換個關鍵字試試看，或是直接提出你的全新想法！</p>
            <button
              type="button"
              className="primary-btn"
              onClick={() => setIsNewModalOpen(true)}
            >
              <Plus size={18} />
              <span>提出新點子</span>
            </button>
          </div>
        ) : (
          <div className="idea-list">
            {filteredIdeas.map((idea) => (
              <IdeaCard
                key={idea.id}
                idea={idea}
                hasVoted={votedIds.has(idea.id)}
                onToggleVote={handleToggleVote}
                onSelect={(item) => setSelectedIdeaId(item.id)}
                onDelete={idea.isOwn ? handleDeleteIdea : undefined}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>IdeaPulse · 開放式點子提案、投票與意見討論平台</p>
        </div>
      </footer>

      {selectedIdea && (
        <IdeaModal
          idea={selectedIdea}
          hasVoted={votedIds.has(selectedIdea.id)}
          likedCommentIds={likedCommentIds}
          defaultAuthor={defaultAuthor}
          onClose={() => setSelectedIdeaId(null)}
          onToggleVote={handleToggleVote}
          onChangeStatus={handleChangeStatus}
          onAddComment={handleAddComment}
          onToggleCommentLike={handleToggleCommentLike}
          onDeleteComment={handleDeleteComment}
        />
      )}

      {isNewModalOpen && (
        <NewIdeaModal
          defaultAuthor={defaultAuthor}
          onClose={() => setIsNewModalOpen(false)}
          onCreate={handleCreateIdea}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
