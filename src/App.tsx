import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ClipboardList,
  Download,
  Home,
  Layers,
  Menu,
  Moon,
  RotateCcw,
  Sigma,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS, SUBJECTS } from './data';
import { MockRecord, StudyStatus, SubjectId, UserProgress } from './types';
import {
  DEFAULT_PROGRESS,
  addMockRecord,
  loadProgress,
  loadTheme,
  saveProgress,
  saveTheme,
  toggleStatus,
} from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { KnowledgeView } from './components/KnowledgeView';
import { QuestionBankView } from './components/QuestionBankView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { MockExamView } from './components/MockExamView';

type ActiveView = 'dashboard' | 'chapter' | 'bank' | 'formulas' | 'mock' | 'mistakes';

export default function App() {
  const [subjectId, setSubjectId] = useState<SubjectId>('math');
  const [view, setView] = useState<ActiveView>('dashboard');
  const [activeChapterId, setActiveChapterId] = useState<string>(SUBJECTS.math.chapters[0].id);
  const [chapterTab, setChapterTab] = useState<'summary' | 'questions'>('summary');
  const [mistakeTab, setMistakeTab] = useState<'wrong' | 'bookmark'>('wrong');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const subject = SUBJECTS[subjectId];
  const subjectQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.subjectId === subjectId),
    [subjectId]
  );

  const activeChapter = useMemo(() => {
    return subject.chapters.find((c) => c.id === activeChapterId) ?? subject.chapters[0];
  }, [subject, activeChapterId]);

  const activeChapterQuestions = useMemo(
    () => subjectQuestions.filter((q) => q.chapterId === activeChapter.id),
    [subjectQuestions, activeChapter]
  );

  const mistakeQuestions = useMemo(() => {
    if (mistakeTab === 'wrong') {
      return subjectQuestions.filter((q) => progress.status[q.id] === 'wrong');
    }
    return subjectQuestions.filter((q) => !!progress.bookmarks[q.id]);
  }, [subjectQuestions, progress, mistakeTab]);

  const wrongCount = useMemo(
    () => subjectQuestions.filter((q) => progress.status[q.id] === 'wrong').length,
    [subjectQuestions, progress]
  );
  const bookmarkCount = useMemo(
    () => subjectQuestions.filter((q) => !!progress.bookmarks[q.id]).length,
    [subjectQuestions, progress]
  );

  const handleSwitchSubject = (nextId: SubjectId) => {
    setSubjectId(nextId);
    setActiveChapterId(SUBJECTS[nextId].chapters[0].id);
    if (view === 'chapter') {
      setChapterTab('summary');
    }
    setSidebarOpen(false);
  };

  const handleOpenChapter = (chId: string, tab: 'summary' | 'questions' = 'summary') => {
    setActiveChapterId(chId);
    setChapterTab(tab);
    setView('chapter');
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionId: string, opt: string) => {
    const q = ALL_QUESTIONS.find((item) => item.id === questionId);
    setProgress((prev) => {
      const next: UserProgress = {
        ...prev,
        answers: { ...prev.answers, [questionId]: opt },
      };
      if (q && q.type === 'single') {
        if (opt === q.answer && prev.status[questionId] !== 'mastered') {
          next.status = { ...prev.status, [questionId]: 'mastered' };
        } else if (opt !== q.answer) {
          next.status = { ...prev.status, [questionId]: 'wrong' };
        }
      }
      return next;
    });
  };

  const handleToggleStatus = (questionId: string, target: StudyStatus) => {
    setProgress((prev) => toggleStatus(prev, questionId, target));
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarks: { ...prev.bookmarks, [questionId]: !prev.bookmarks[questionId] },
    }));
  };

  const handleSaveNote = (questionId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [questionId]: text },
    }));
  };

  const handleToggleReadChapter = (chId: string) => {
    setProgress((prev) => ({
      ...prev,
      readChapters: { ...prev.readChapters, [chId]: !prev.readChapters[chId] },
    }));
  };

  const handleRecordMock = (record: MockRecord) => {
    setProgress((prev) => addMockRecord(prev, record));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shu-review-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<UserProgress>;
        setProgress({
          status: parsed.status ?? {},
          bookmarks: parsed.bookmarks ?? {},
          answers: parsed.answers ?? {},
          notes: parsed.notes ?? {},
          readChapters: parsed.readChapters ?? {},
          mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
        });
      } catch {
        alert('导入失败：JSON 文件格式不正确。');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetProgress = () => {
    if (window.confirm('确定要清空所有做题记录、错题本、收藏和笔记吗？此操作不可撤销。')) {
      setProgress({ ...DEFAULT_PROGRESS });
    }
  };

  const pageTitle = (() => {
    if (view === 'dashboard') return '复习总览看板';
    if (view === 'chapter') return `${activeChapter.number} ${activeChapter.title}`;
    if (view === 'bank') return '全科刷题中心';
    if (view === 'formulas') return '公式速查表';
    if (view === 'mock') return '限时模拟测验';
    return '错题本与收藏夹';
  })();

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">SHU</div>
          <div>
            <div className="brand-title">上大期末复习工坊</div>
            <div className="brand-sub">高数 A(1) · 大物 A(1)</div>
          </div>
          <button
            type="button"
            className="btn btn-icon btn-ghost mobile-menu-btn"
            style={{ marginLeft: 'auto', color: '#fff' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="关闭菜单"
          >
            <X size={18} />
          </button>
        </div>

        <div className="subject-switch">
          <button
            type="button"
            className={`subject-tab math ${subjectId === 'math' ? 'active' : ''}`}
            onClick={() => handleSwitchSubject('math')}
          >
            高等数学 A(1)
          </button>
          <button
            type="button"
            className={`subject-tab physics ${subjectId === 'physics' ? 'active' : ''}`}
            onClick={() => handleSwitchSubject('physics')}
          >
            大学物理 A(1)
          </button>
        </div>

        <nav className="nav-section">
          <div className="nav-section-title">学习工具</div>
          <button
            type="button"
            className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              setView('dashboard');
              setSidebarOpen(false);
            }}
          >
            <Home size={16} />
            <span className="nav-item-label">总览看板</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'bank' ? 'active' : ''}`}
            onClick={() => {
              setView('bank');
              setSidebarOpen(false);
            }}
          >
            <Layers size={16} />
            <span className="nav-item-label">刷题中心</span>
            <span className="nav-badge">{subjectQuestions.length}</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'formulas' ? 'active' : ''}`}
            onClick={() => {
              setView('formulas');
              setSidebarOpen(false);
            }}
          >
            <Sigma size={16} />
            <span className="nav-item-label">公式速查表</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'mock' ? 'active' : ''}`}
            onClick={() => {
              setView('mock');
              setSidebarOpen(false);
            }}
          >
            <ClipboardList size={16} />
            <span className="nav-item-label">模拟测验</span>
          </button>
          <button
            type="button"
            className={`nav-item ${view === 'mistakes' ? 'active' : ''}`}
            onClick={() => {
              setView('mistakes');
              setSidebarOpen(false);
            }}
          >
            <AlertCircle size={16} />
            <span className="nav-item-label">错题与收藏</span>
            {(wrongCount > 0 || bookmarkCount > 0) && (
              <span className="nav-badge">
                {wrongCount}/{bookmarkCount}
              </span>
            )}
          </button>
        </nav>

        <nav className="nav-section" style={{ flex: 1 }}>
          <div className="nav-section-title">章节复习（{subject.chapters.length}章）</div>
          {subject.chapters.map((ch) => {
            const count = subjectQuestions.filter((q) => q.chapterId === ch.id).length;
            const isRead = !!progress.readChapters[ch.id];
            const isActive = view === 'chapter' && activeChapter.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleOpenChapter(ch.id, 'summary')}
              >
                <span className={`nav-check ${isRead ? 'done' : ''}`} title={isRead ? '已读总结' : '未读'} />
                <span className="nav-item-label">
                  {ch.number} {ch.shortTitle}
                </span>
                <span className="nav-badge">{count}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(255,255,255,0.14)',
                color: '#e2ecf9',
              }}
              onClick={handleExport}
            >
              <Download size={13} />
              导出进度
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(255,255,255,0.14)',
                color: '#e2ecf9',
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={13} />
              导入
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImport}
            />
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            style={{ color: 'var(--sidebar-muted)', justifyContent: 'flex-start' }}
            onClick={handleResetProgress}
          >
            <RotateCcw size={13} />
            重置学习记录
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="打开菜单"
            >
              <Menu size={18} />
            </button>
            <span className={`topbar-pill ${subjectId}`}>{subject.shortName}</span>
            <span className="topbar-title">{pageTitle}</span>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className="btn btn-icon"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title={theme === 'light' ? '切换深色模式' : '切换浅色模式'}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>
        </header>

        <main className="content-wrap">
          {view === 'dashboard' && (
            <DashboardView
              subject={subject}
              questions={subjectQuestions}
              progress={progress}
              onOpenChapter={(chId) => handleOpenChapter(chId, 'summary')}
              onOpenView={(next) => {
                setView(next);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {view === 'chapter' && (
            <div>
              <div className="sub-tabs no-print">
                <button
                  type="button"
                  className={`sub-tab ${chapterTab === 'summary' ? 'active' : ''}`}
                  onClick={() => setChapterTab('summary')}
                >
                  <BookOpen size={15} />
                  核心知识点总结
                </button>
                <button
                  type="button"
                  className={`sub-tab ${chapterTab === 'questions' ? 'active' : ''}`}
                  onClick={() => setChapterTab('questions')}
                >
                  <Layers size={15} />
                  本章精选复习题 ({activeChapterQuestions.length})
                </button>
              </div>

              {chapterTab === 'summary' ? (
                <KnowledgeView
                  chapter={activeChapter}
                  isRead={!!progress.readChapters[activeChapter.id]}
                  onToggleRead={() => handleToggleReadChapter(activeChapter.id)}
                  onJumpQuestions={() => {
                    setChapterTab('questions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  questionCount={activeChapterQuestions.length}
                />
              ) : (
                <QuestionBankView
                  key={activeChapter.id}
                  subject={subject}
                  questions={activeChapterQuestions}
                  progress={progress}
                  fixedChapterId={activeChapter.id}
                  onSelectOption={handleSelectOption}
                  onToggleStatus={handleToggleStatus}
                  onToggleBookmark={handleToggleBookmark}
                  onSaveNote={handleSaveNote}
                />
              )}
            </div>
          )}

          {view === 'bank' && (
            <QuestionBankView
              key={`bank-${subjectId}`}
              subject={subject}
              questions={subjectQuestions}
              progress={progress}
              onSelectOption={handleSelectOption}
              onToggleStatus={handleToggleStatus}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
            />
          )}

          {view === 'formulas' && <FormulaSheetView subject={subject} />}

          {view === 'mock' && (
            <MockExamView
              subject={subject}
              questions={subjectQuestions}
              progress={progress}
              onSelectOption={handleSelectOption}
              onToggleStatus={handleToggleStatus}
              onToggleBookmark={handleToggleBookmark}
              onSaveNote={handleSaveNote}
              onRecordMock={handleRecordMock}
            />
          )}

          {view === 'mistakes' && (
            <div>
              <div className="sub-tabs no-print">
                <button
                  type="button"
                  className={`sub-tab ${mistakeTab === 'wrong' ? 'active' : ''}`}
                  onClick={() => setMistakeTab('wrong')}
                >
                  <AlertCircle size={15} />
                  错题本 ({wrongCount})
                </button>
                <button
                  type="button"
                  className={`sub-tab ${mistakeTab === 'bookmark' ? 'active' : ''}`}
                  onClick={() => setMistakeTab('bookmark')}
                >
                  <BookOpen size={15} />
                  收藏夹 ({bookmarkCount})
                </button>
              </div>
              <QuestionBankView
                key={`mistakes-${subjectId}-${mistakeTab}`}
                subject={subject}
                questions={mistakeQuestions}
                progress={progress}
                emptyMessage={
                  mistakeTab === 'wrong'
                    ? '当前科目还没有错题记录，答错单选题或点击题目上的“错题”按钮即可自动收录。'
                    : '当前科目还没有收藏题目，点击题目上的“收藏”按钮即可收录重点难题。'
                }
                onSelectOption={handleSelectOption}
                onToggleStatus={handleToggleStatus}
                onToggleBookmark={handleToggleBookmark}
                onSaveNote={handleSaveNote}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
