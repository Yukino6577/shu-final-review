import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { Question, QuestionSource, QuestionType, StudyStatus, SubjectInfo, UserProgress } from '../types';
import { QuestionCard } from './QuestionCard';

interface QuestionBankViewProps {
  subject: SubjectInfo;
  questions: Question[];
  progress: UserProgress;
  fixedChapterId?: string;
  defaultStatusFilter?: 'all' | 'todo' | 'mastered' | 'wrong' | 'bookmark';
  emptyMessage?: string;
  onSelectOption: (id: string, opt: string) => void;
  onToggleStatus: (id: string, target: StudyStatus) => void;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  subject,
  questions,
  progress,
  fixedChapterId,
  defaultStatusFilter = 'all',
  emptyMessage = '没有符合当前筛选条件的题目，可以尝试清空筛选条件。',
  onSelectOption,
  onToggleStatus,
  onToggleBookmark,
  onSaveNote,
}) => {
  const [keyword, setKeyword] = useState('');
  const [chapterId, setChapterId] = useState<string>(fixedChapterId ?? 'all');
  const [source, setSource] = useState<QuestionSource | 'all'>('all');
  const [type, setType] = useState<QuestionType | 'all'>('all');
  const [difficulty, setDifficulty] = useState<'all' | '1' | '2' | '3'>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'todo' | 'mastered' | 'wrong' | 'bookmark'
  >(defaultStatusFilter);

  const effectiveChapter = fixedChapterId ?? chapterId;

  const chapterMap = useMemo(() => {
    const m: Record<string, string> = {};
    subject.chapters.forEach((c) => {
      m[c.id] = `${c.number} ${c.shortTitle}`;
    });
    return m;
  }, [subject]);

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return questions.filter((q) => {
      if (effectiveChapter !== 'all' && q.chapterId !== effectiveChapter) return false;
      if (source !== 'all' && q.source !== source) return false;
      if (type !== 'all' && q.type !== type) return false;
      if (difficulty !== 'all' && String(q.difficulty) !== difficulty) return false;

      const st = progress.status[q.id] ?? 'none';
      const bm = !!progress.bookmarks[q.id];
      if (statusFilter === 'todo' && st !== 'none') return false;
      if (statusFilter === 'mastered' && st !== 'mastered') return false;
      if (statusFilter === 'wrong' && st !== 'wrong') return false;
      if (statusFilter === 'bookmark' && !bm) return false;

      if (kw) {
        const hay = [
          q.title,
          q.prompt,
          q.sourceDetail,
          q.analysis,
          ...q.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [questions, effectiveChapter, source, type, difficulty, statusFilter, keyword, progress]);

  const resetFilters = () => {
    setKeyword('');
    if (!fixedChapterId) setChapterId('all');
    setSource('all');
    setType('all');
    setDifficulty('all');
    setStatusFilter(defaultStatusFilter);
  };

  return (
    <div>
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="input input-search"
            placeholder="搜索知识点、题型或年份（如：欧拉、2025、光栅）..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        {!fixedChapterId && (
          <select
            className="select"
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
          >
            <option value="all">全部章节</option>
            {subject.chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.number} {c.shortTitle}
              </option>
            ))}
          </select>
        )}

        <select
          className="select"
          value={source}
          onChange={(e) => setSource(e.target.value as QuestionSource | 'all')}
        >
          <option value="all">全部来源</option>
          <option value="真题">历年真题</option>
          <option value="课本">高等数学课本</option>
          <option value="学习指导">大物学习指导</option>
          <option value="考研">考研精选</option>
          <option value="改编">改编强化</option>
        </select>

        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value as QuestionType | 'all')}
        >
          <option value="all">全部题型</option>
          <option value="single">单项选择题</option>
          <option value="fill">填空题</option>
          <option value="calc">计算题</option>
          <option value="proof">证明/综合题</option>
        </select>

        <select
          className="select"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as 'all' | '1' | '2' | '3')}
        >
          <option value="all">全部难度</option>
          <option value="1">基础 ★</option>
          <option value="2">中档 ★★</option>
          <option value="3">提高 ★★★</option>
        </select>

        <select
          className="select"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value as 'all' | 'todo' | 'mastered' | 'wrong' | 'bookmark'
            )
          }
        >
          <option value="all">全部状态</option>
          <option value="todo">未标记</option>
          <option value="mastered">已掌握</option>
          <option value="wrong">错题本</option>
          <option value="bookmark">已收藏</option>
        </select>

        <button type="button" className="btn btn-sm" onClick={resetFilters}>
          <RotateCcw size={13} />
          重置
        </button>

        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
          共 {filtered.length} 题
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">{emptyMessage}</div>
      ) : (
        <div className="q-list">
          {filtered.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={`#${idx + 1}`}
              chapterLabel={!fixedChapterId ? chapterMap[q.chapterId] : undefined}
              status={progress.status[q.id] ?? 'none'}
              bookmarked={!!progress.bookmarks[q.id]}
              selectedOption={progress.answers[q.id]}
              note={progress.notes[q.id] ?? ''}
              onSelectOption={(opt) => onSelectOption(q.id, opt)}
              onToggleStatus={(target) => onToggleStatus(q.id, target)}
              onToggleBookmark={() => onToggleBookmark(q.id)}
              onSaveNote={(t) => onSaveNote(q.id, t)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
