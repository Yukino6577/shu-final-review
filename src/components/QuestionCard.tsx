import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  StickyNote,
  XCircle,
} from 'lucide-react';
import { Question, StudyStatus } from '../types';
import { MathText } from './MathText';
import { Diagram } from './Diagram';

interface QuestionCardProps {
  question: Question;
  indexLabel?: string;
  chapterLabel?: string;
  status: StudyStatus;
  bookmarked: boolean;
  selectedOption?: string;
  note?: string;
  forceShowSolution?: boolean;
  hideGrading?: boolean;
  onSelectOption: (option: string) => void;
  onToggleStatus: (target: StudyStatus) => void;
  onToggleBookmark: () => void;
  onSaveNote: (text: string) => void;
}

const TYPE_LABEL: Record<Question['type'], string> = {
  single: '单选',
  fill: '填空',
  calc: '计算',
  proof: '证明/综合',
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  indexLabel,
  chapterLabel,
  status,
  bookmarked,
  selectedOption,
  note = '',
  forceShowSolution = false,
  hideGrading = false,
  onSelectOption,
  onToggleStatus,
  onToggleBookmark,
  onSaveNote,
}) => {
  const [showSolution, setShowSolution] = useState(false);
  const [showNote, setShowNote] = useState(false);

  const isExpanded = forceShowSolution || showSolution;
  const isMcq = question.type === 'single' && question.options && question.options.length > 0;
  const isAnsweredCorrectly = isMcq && selectedOption === question.answer;

  const cardClass =
    status === 'mastered'
      ? 'q-card is-mastered'
      : status === 'wrong'
      ? 'q-card is-wrong'
      : 'q-card';

  return (
    <article className={cardClass} id={`q-${question.id}`}>
      <div className="q-meta">
        <div className="q-badges">
          {indexLabel && <span className="badge badge-neutral">{indexLabel}</span>}
          <span className={`badge badge-src-${question.source}`}>{question.source}</span>
          <span className="badge badge-neutral">{TYPE_LABEL[question.type]}</span>
          {chapterLabel && <span className="badge badge-neutral">{chapterLabel}</span>}
          <span className="diff-dots" title={`难度 ${question.difficulty}/3`}>
            {'★'.repeat(question.difficulty)}
            <span style={{ opacity: 0.25 }}>{'★'.repeat(3 - question.difficulty)}</span>
          </span>
        </div>
        <span className="q-source-detail">{question.sourceDetail}</span>
      </div>

      <h3 className="q-title">{question.title}</h3>

      <div className="q-prompt">
        <MathText text={question.prompt} block />
      </div>

      {question.diagram && <Diagram id={question.diagram} />}

      {isMcq && (
        <div className="options-grid">
          {question.options!.map((opt) => {
            let cls = 'option-btn';
            if (selectedOption === opt.key) {
              if (!hideGrading && (isExpanded || selectedOption)) {
                cls += opt.key === question.answer ? ' correct' : ' incorrect';
              } else {
                cls += ' selected';
              }
            } else if (!hideGrading && isExpanded && opt.key === question.answer) {
              cls += ' correct';
            }
            return (
              <button
                key={opt.key}
                type="button"
                className={cls}
                onClick={() => onSelectOption(opt.key)}
              >
                <span className="option-key">{opt.key}.</span>
                <MathText text={opt.text} />
              </button>
            );
          })}
        </div>
      )}

      {!hideGrading && isMcq && selectedOption && (
        <div
          style={{
            fontSize: '13px',
            marginTop: '6px',
            fontWeight: 600,
            color: isAnsweredCorrectly ? 'var(--success)' : 'var(--danger)',
          }}
        >
          {isAnsweredCorrectly
            ? '回答正确！可展开完整解析巩固思路。'
            : `已选 ${selectedOption}，正确答案是 ${question.answer}，建议查看下方解析并加入错题本。`}
        </div>
      )}

      <div className="q-actions">
        <div className="q-actions-group">
          {!forceShowSolution && (
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => setShowSolution((s) => !s)}
            >
              {isExpanded ? <EyeOff size={14} /> : <Eye size={14} />}
              {isExpanded ? '收起解析' : '查看答案与完整解析'}
              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${showNote ? 'active-warn' : ''}`}
            onClick={() => setShowNote((s) => !s)}
          >
            <StickyNote size={14} />
            笔记{note.trim() ? ' *' : ''}
          </button>
        </div>

        <div className="q-actions-group">
          <button
            type="button"
            className={`btn btn-sm ${bookmarked ? 'active-warn' : ''}`}
            onClick={onToggleBookmark}
            title="收藏题目"
          >
            <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
            {bookmarked ? '已收藏' : '收藏'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${status === 'mastered' ? 'active-success' : ''}`}
            onClick={() => onToggleStatus('mastered')}
          >
            <CheckCircle2 size={14} />
            掌握
          </button>
          <button
            type="button"
            className={`btn btn-sm ${status === 'wrong' ? 'active-danger' : ''}`}
            onClick={() => onToggleStatus('wrong')}
          >
            <XCircle size={14} />
            错题
          </button>
        </div>
      </div>

      {showNote && (
        <div className="note-box">
          <textarea
            className="note-textarea"
            placeholder="记录你的卡点、关键变形或易错提醒（自动保存）..."
            value={note}
            onChange={(e) => onSaveNote(e.target.value)}
          />
        </div>
      )}

      {isExpanded && (
        <div className="solution-box">
          <div className="solution-answer">
            <span>【参考答案】</span>
            <MathText text={question.answer} />
          </div>
          <div className="solution-heading">【完整解析】</div>
          <MathText text={question.analysis} block />
          {question.keyTakeaway && (
            <div className="solution-takeaway">
              <Lightbulb
                size={14}
                style={{ verticalAlign: '-2px', marginRight: '5px', color: 'var(--accent)' }}
              />
              <strong>方法提炼：</strong>
              <MathText text={question.keyTakeaway} />
            </div>
          )}
        </div>
      )}
    </article>
  );
};
