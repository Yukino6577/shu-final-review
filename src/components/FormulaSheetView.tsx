import React, { useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { SubjectInfo } from '../types';
import { FormulaBlock, MathText } from './MathText';

interface FormulaSheetViewProps {
  subject: SubjectInfo;
}

export const FormulaSheetView: React.FC<FormulaSheetViewProps> = ({ subject }) => {
  const [keyword, setKeyword] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('all');

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return subject.chapters
      .filter((c) => selectedChapter === 'all' || c.id === selectedChapter)
      .map((c) => ({
        chapter: c,
        formulas: c.formulas.filter((f) => {
          if (!kw) return true;
          return (
            f.name.toLowerCase().includes(kw) ||
            f.latex.toLowerCase().includes(kw) ||
            (f.note ?? '').toLowerCase().includes(kw)
          );
        }),
      }))
      .filter((g) => g.formulas.length > 0);
  }, [subject, keyword, selectedChapter]);

  const totalCount = filtered.reduce((sum, g) => sum + g.formulas.length, 0);

  return (
    <div>
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="input input-search"
            placeholder="搜索公式名称、符号或说明（如：洛必达、欧拉、卡诺、光栅）..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <select
          className="select"
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(e.target.value)}
        >
          <option value="all">全部章节</option>
          {subject.chapters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.number} {c.shortTitle}
            </option>
          ))}
        </select>
        <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>共 {totalCount} 条</span>
        <button type="button" className="btn btn-sm" onClick={() => window.print()}>
          <Printer size={14} />
          打印速查表
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">没有匹配的公式，请换个关键词试试。</div>
      ) : (
        filtered.map(({ chapter, formulas }) => (
          <section key={chapter.id} style={{ marginBottom: '22px' }}>
            <h3
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                margin: '0 0 10px',
                fontSize: '16px',
              }}
            >
              <span
                className={`chapter-num ${subject.id === 'physics' ? 'physics' : ''}`}
              >
                {chapter.number}
              </span>
              {chapter.title}
            </h3>
            <div className="formula-grid">
              {formulas.map((f, idx) => (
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
          </section>
        ))
      )}
    </div>
  );
};
