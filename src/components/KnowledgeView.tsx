import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Printer,
  Sigma,
} from 'lucide-react';
import { Chapter } from '../types';
import { FormulaBlock, MathText } from './MathText';

interface KnowledgeViewProps {
  chapter: Chapter;
  isRead: boolean;
  onToggleRead: () => void;
  onJumpQuestions: () => void;
  questionCount: number;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({
  chapter,
  isRead,
  onToggleRead,
  onJumpQuestions,
  questionCount,
}) => {
  const [openMap, setOpenMap] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    chapter.knowledgePoints.forEach((_, i) => {
      init[i] = true;
    });
    return init;
  });

  const allExpanded = chapter.knowledgePoints.every((_, i) => openMap[i] !== false);

  const toggleAll = () => {
    const next: Record<number, boolean> = {};
    chapter.knowledgePoints.forEach((_, i) => {
      next[i] = !allExpanded;
    });
    setOpenMap(next);
  };

  return (
    <div>
      {chapter.scopeNote && (
        <div className="notice-banner">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>考纲范围提示：</strong>
            <MathText text={chapter.scopeNote} />
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span
                className={`chapter-num ${chapter.subjectId === 'physics' ? 'physics' : ''}`}
              >
                {chapter.number}
              </span>
              <span
                className={`badge ${
                  chapter.examWeight === '高频必考'
                    ? 'badge-weight-high'
                    : chapter.examWeight === '重点掌握'
                    ? 'badge-weight-mid'
                    : 'badge-weight-low'
                }`}
              >
                {chapter.examWeight}
              </span>
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '20px' }}>{chapter.title}</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
              <MathText text={chapter.summary} />
            </p>
          </div>
          <div className="no-print" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={toggleAll}>
              {allExpanded ? '全部折叠' : '全部展开'}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              打印本章
            </button>
            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'active-success' : ''}`}
              onClick={onToggleRead}
            >
              <CheckCircle2 size={14} />
              {isRead ? '已复习总结' : '标记已复习'}
            </button>
            <button type="button" className="btn btn-sm btn-primary" onClick={onJumpQuestions}>
              <BookOpen size={14} />
              去刷本章 ({questionCount}题)
            </button>
          </div>
        </div>
      </div>

      <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '18px 0 10px' }}>
        <BookOpen size={18} color="var(--accent)" />
        核心知识点精讲
      </h3>
      <div className="kp-list">
        {chapter.knowledgePoints.map((kp, idx) => {
          const isOpen = openMap[idx] !== false;
          return (
            <section className="kp-card" key={idx}>
              <button
                type="button"
                className="kp-header"
                onClick={() => setOpenMap((prev) => ({ ...prev, [idx]: !isOpen }))}
              >
                <span>
                  {idx + 1}. {kp.title}
                </span>
                {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
              </button>
              {isOpen && (
                <div className="kp-body">
                  <MathText text={kp.content} block />
                  {kp.highlights && kp.highlights.length > 0 && (
                    <ul className="kp-highlights">
                      {kp.highlights.map((h, hIdx) => (
                        <li key={hIdx}>
                          <MathText text={h} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {kp.warning && (
                    <div className="kp-warning">
                      <strong>易错警示：</strong>
                      <MathText text={kp.warning} />
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '22px 0 10px' }}>
        <Sigma size={18} color="var(--accent)" />
        高频公式速查表
      </h3>
      <div className="formula-grid" style={{ marginBottom: '22px' }}>
        {chapter.formulas.map((f, idx) => (
          <div className="formula-card" key={idx}>
            <div className="formula-name">{f.name}</div>
            <FormulaBlock latex={f.latex} />
            {f.note && (
              <div className="formula-note">
                <MathText text={f.note} />
              </div>
            )}
          </div>
        ))}
      </div>

      {chapter.pitfalls.length > 0 && (
        <div className="pitfall-card">
          <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertTriangle size={16} color="var(--warn)" />
            期末考场高频易错清单
          </div>
          <ul>
            {chapter.pitfalls.map((p, idx) => (
              <li key={idx}>
                <MathText text={p} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
