import React from 'react';
import {
  AlertCircle,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  Sigma,
  Target,
} from 'lucide-react';
import { Question, SubjectInfo, UserProgress } from '../types';
import { MathText } from './MathText';

interface DashboardViewProps {
  subject: SubjectInfo;
  questions: Question[];
  progress: UserProgress;
  onOpenChapter: (chapterId: string) => void;
  onOpenView: (view: 'bank' | 'formulas' | 'mock' | 'mistakes') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  subject,
  questions,
  progress,
  onOpenChapter,
  onOpenView,
}) => {
  const totalQ = questions.length;
  const masteredCount = questions.filter((q) => progress.status[q.id] === 'mastered').length;
  const wrongCount = questions.filter((q) => progress.status[q.id] === 'wrong').length;
  const bookmarkCount = questions.filter((q) => progress.bookmarks[q.id]).length;
  const readChCount = subject.chapters.filter((c) => progress.readChapters[c.id]).length;

  const sourceStats = ['真题', '课本', '学习指导', '考研', '改编']
    .map((s) => ({ name: s, count: questions.filter((q) => q.source === s).length }))
    .filter((item) => item.count > 0);

  return (
    <div>
      <section className={`hero-card ${subject.id === 'physics' ? 'physics' : ''}`}>
        <div>
          <h1 className="hero-title">{subject.name} · 期末总复习</h1>
          <p className="hero-desc">
            配套教材：{subject.textbook}
            <br />
            复习范围：{subject.scopeDesc}
          </p>
          <div className="hero-tags">
            <span className="hero-tag">{subject.chapters.length} 个核心章节</span>
            <span className="hero-tag">{totalQ} 道精选真题与详解</span>
            <span className="hero-tag warn">{subject.excludeNotice}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn"
            style={{ background: '#fff', color: '#0f2544', border: 0, fontWeight: 700 }}
            onClick={() => onOpenView('mock')}
          >
            <ClipboardList size={15} />
            随机模拟考
          </button>
          <button
            type="button"
            className="btn"
            style={{
              background: 'rgba(255,255,255,0.16)',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.3)',
            }}
            onClick={() => onOpenView('formulas')}
          >
            <Sigma size={15} />
            公式速查表
          </button>
        </div>
      </section>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">
            <CheckCircle2 size={15} color="var(--success)" />
            已掌握题目
          </div>
          <div className="stat-value">
            {masteredCount}
            <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-muted)' }}>
              {' '}
              / {totalQ}
            </span>
          </div>
          <div className="stat-sub">
            完成率 {totalQ ? Math.round((masteredCount / totalQ) * 100) : 0}%
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">
            <BookOpen size={15} color="var(--accent)" />
            已复习章节总结
          </div>
          <div className="stat-value">
            {readChCount}
            <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-muted)' }}>
              {' '}
              / {subject.chapters.length}
            </span>
          </div>
          <div className="stat-sub">每章均含精讲、公式与易错点</div>
        </div>

        <div
          className="stat-card"
          style={{ cursor: 'pointer' }}
          onClick={() => onOpenView('mistakes')}
        >
          <div className="stat-label">
            <AlertCircle size={15} color="var(--danger)" />
            错题本
          </div>
          <div className="stat-value" style={{ color: wrongCount ? 'var(--danger)' : undefined }}>
            {wrongCount}
          </div>
          <div className="stat-sub">点击集中重做错题</div>
        </div>

        <div
          className="stat-card"
          style={{ cursor: 'pointer' }}
          onClick={() => onOpenView('mistakes')}
        >
          <div className="stat-label">
            <Bookmark size={15} color="var(--warn)" />
            已收藏题目
          </div>
          <div className="stat-value">{bookmarkCount}</div>
          <div className="stat-sub">重点难题考前再过一遍</div>
        </div>
      </div>

      <div
        className="card"
        style={{
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          padding: '14px 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', fontWeight: 600 }}>
          <Target size={16} color="var(--accent)" />
          题库来源分布：
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {sourceStats.map((s) => (
            <span key={s.name} className={`badge badge-src-${s.name}`}>
              {s.name} · {s.count} 题
            </span>
          ))}
        </div>
      </div>

      <h2 style={{ fontSize: '17px', margin: '0 0 12px' }}>章节复习地图</h2>
      <div className="chapter-grid">
        {subject.chapters.map((ch) => {
          const chQs = questions.filter((q) => q.chapterId === ch.id);
          const chMastered = chQs.filter((q) => progress.status[q.id] === 'mastered').length;
          const pct = chQs.length ? Math.round((chMastered / chQs.length) * 100) : 0;
          const isRead = !!progress.readChapters[ch.id];

          return (
            <article
              key={ch.id}
              className="chapter-card"
              onClick={() => onOpenChapter(ch.id)}
            >
              <div className="chapter-card-head">
                <span
                  className={`chapter-num ${subject.id === 'physics' ? 'physics' : ''}`}
                >
                  {ch.number}
                </span>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {isRead && (
                    <span className="badge" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
                      总结已读
                    </span>
                  )}
                  <span
                    className={`badge ${
                      ch.examWeight === '高频必考'
                        ? 'badge-weight-high'
                        : ch.examWeight === '重点掌握'
                        ? 'badge-weight-mid'
                        : 'badge-weight-low'
                    }`}
                  >
                    {ch.examWeight}
                  </span>
                </div>
              </div>
              <h3 className="chapter-card-title">{ch.title}</h3>
              <p className="chapter-card-desc">
                <MathText text={ch.summary} />
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    marginBottom: '5px',
                  }}
                >
                  <span>
                    已掌握 {chMastered} / {chQs.length} 题
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${
                      pct === 100 ? 'success' : subject.id === 'physics' ? 'physics' : ''
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
