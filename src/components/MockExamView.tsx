import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, Play, RotateCcw, Send } from 'lucide-react';
import { MockRecord, Question, StudyStatus, SubjectInfo, UserProgress } from '../types';
import { QuestionCard } from './QuestionCard';

interface MockExamViewProps {
  subject: SubjectInfo;
  questions: Question[];
  progress: UserProgress;
  onSelectOption: (id: string, opt: string) => void;
  onToggleStatus: (id: string, target: StudyStatus) => void;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onRecordMock: (record: MockRecord) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  subject,
  questions,
  progress,
  onSelectOption,
  onToggleStatus,
  onToggleBookmark,
  onSaveNote,
  onRecordMock,
}) => {
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(() =>
    subject.chapters.map((c) => c.id)
  );
  const [durationMin, setDurationMin] = useState(60);
  const [onlyPastPapers, setOnlyPastPapers] = useState(false);

  const [examQuestions, setExamQuestions] = useState<Question[] | null>(null);
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [startedAt, setStartedAt] = useState(0);

  // reset selection if subject changes
  useEffect(() => {
    setSelectedChapterIds(subject.chapters.map((c) => c.id));
    setExamQuestions(null);
    setSubmitted(false);
  }, [subject.id, subject.chapters]);

  useEffect(() => {
    if (!examQuestions || submitted) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examQuestions, submitted]);

  const pool = useMemo(() => {
    return questions.filter(
      (q) =>
        selectedChapterIds.includes(q.chapterId) &&
        (!onlyPastPapers || q.source === '真题')
    );
  }, [questions, selectedChapterIds, onlyPastPapers]);

  const startExam = () => {
    const singles = shuffle(pool.filter((q) => q.type === 'single')).slice(0, 5);
    const fills = shuffle(pool.filter((q) => q.type === 'fill')).slice(0, 4);
    const calcs = shuffle(
      pool.filter((q) => q.type === 'calc' || q.type === 'proof')
    ).slice(0, 4);
    const picked = [...singles, ...fills, ...calcs];
    if (picked.length === 0) return;

    setExamQuestions(picked);
    setExamAnswers({});
    setSelfScores({});
    setSubmitted(false);
    setTimeLeft(durationMin * 60);
    setStartedAt(Date.now());
  };

  const getPoints = (q: Question): number => {
    if (q.type === 'single') return 6;
    if (q.type === 'fill') return 7;
    return 10.5;
  };

  const maxScore = useMemo(() => {
    if (!examQuestions) return 100;
    const raw = examQuestions.reduce((sum, q) => sum + getPoints(q), 0);
    return Math.round(raw);
  }, [examQuestions]);

  const currentScore = useMemo(() => {
    if (!examQuestions) return 0;
    let total = 0;
    examQuestions.forEach((q) => {
      const pts = getPoints(q);
      if (q.type === 'single') {
        if (examAnswers[q.id] === q.answer) total += pts;
      } else {
        total += selfScores[q.id] ?? 0;
      }
    });
    return Math.round(total * 10) / 10;
  }, [examQuestions, examAnswers, selfScores]);

  const handleSubmit = () => {
    if (!examQuestions) return;
    setSubmitted(true);
    // Mark objective wrong items automatically if answered wrongly
    examQuestions.forEach((q) => {
      if (q.type === 'single' && examAnswers[q.id]) {
        onSelectOption(q.id, examAnswers[q.id]);
      }
    });
    const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    onRecordMock({
      id: `mock-${Date.now()}`,
      date: new Date().toLocaleString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      subjectId: subject.id,
      score: currentScore,
      total: maxScore,
      durationSec: elapsed,
      questionCount: examQuestions.length,
    });
  };

  const toggleChapter = (id: string) => {
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const chapterMap = useMemo(() => {
    const m: Record<string, string> = {};
    subject.chapters.forEach((c) => {
      m[c.id] = `${c.number} ${c.shortTitle}`;
    });
    return m;
  }, [subject]);

  const recentMocks = progress.mockHistory.filter((r) => r.subjectId === subject.id);

  if (!examQuestions) {
    return (
      <div>
        <div className="card" style={{ marginBottom: '18px' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '20px' }}>
            {subject.shortName} · 随机模拟组卷
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '14px' }}>
            参照上海大学期末试卷题型结构随机抽取（最多 5 道单选 + 4 道填空 + 4 道计算/综合题）。
            交卷后选择题自动判分，填空与计算题提供完整解析供自评打分。
          </p>

          <div style={{ marginBottom: '14px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '8px',
                fontSize: '13.5px',
                fontWeight: 600,
              }}
            >
              <span>选择考查章节（已选 {selectedChapterIds.length}/{subject.chapters.length}）</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setSelectedChapterIds(subject.chapters.map((c) => c.id))}
                >
                  全选
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setSelectedChapterIds([])}
                >
                  清空
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {subject.chapters.map((c) => {
                const checked = selectedChapterIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`btn btn-sm ${checked ? 'btn-primary' : ''}`}
                    onClick={() => toggleChapter(c.id)}
                  >
                    {checked && <CheckCircle2 size={13} />}
                    {c.number} {c.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              paddingTop: '12px',
              borderTop: '1px solid var(--border)',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px' }}>
              考试时长：
              <select
                className="select"
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
              >
                <option value={30}>30 分钟（小测）</option>
                <option value={60}>60 分钟（标准）</option>
                <option value={90}>90 分钟（进阶）</option>
                <option value={120}>120 分钟（全真）</option>
              </select>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13.5px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={onlyPastPapers}
                onChange={(e) => setOnlyPastPapers(e.target.checked)}
              />
              仅抽取上大历年真题
            </label>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              当前可用题池：{pool.length} 题
            </span>
            <button
              type="button"
              className="btn btn-primary"
              disabled={pool.length === 0}
              onClick={startExam}
              style={{ marginLeft: 'auto' }}
            >
              <Play size={15} />
              生成试卷并开始计时
            </button>
          </div>
        </div>

        {recentMocks.length > 0 && (
          <div className="card">
            <h3 style={{ margin: '0 0 12px', fontSize: '15.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={17} color="var(--accent)" />
              历史模拟记录
            </h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              {recentMocks.map((r) => (
                <div
                  key={r.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    background: 'var(--bg)',
                    borderRadius: '8px',
                    fontSize: '13.5px',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  <span>{r.date}</span>
                  <span>共 {r.questionCount} 题</span>
                  <span>用时 {formatTime(r.durationSec)}</span>
                  <strong style={{ color: 'var(--accent)' }}>
                    {r.score} / {r.total} 分
                  </strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const singles = examQuestions.filter((q) => q.type === 'single');
  const fills = examQuestions.filter((q) => q.type === 'fill');
  const calcs = examQuestions.filter((q) => q.type === 'calc' || q.type === 'proof');

  return (
    <div>
      <div className="exam-header">
        <div>
          <strong>{subject.shortName} · 模拟测试卷</strong>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            共 {examQuestions.length} 题 · 满分约 {maxScore} 分
          </div>
        </div>
        <div className={`timer-pill ${timeLeft < 300 ? 'urgent' : ''}`}>
          <Clock size={18} />
          {submitted ? '已交卷' : formatTime(timeLeft)}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          {!submitted ? (
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              <Send size={14} />
              交卷并查看解析
            </button>
          ) : (
            <button type="button" className="btn" onClick={startExam}>
              <RotateCcw size={14} />
              再组一套
            </button>
          )}
          <button
            type="button"
            className="btn"
            onClick={() => {
              setExamQuestions(null);
              setSubmitted(false);
            }}
          >
            返回配置
          </button>
        </div>
      </div>

      {submitted && (
        <div className="score-banner">
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              当前总分（选择题自动判分 + 填空/计算题下方自评累加）
            </div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--success)' }}>
              {currentScore} / {maxScore} 分
            </div>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            选择题答对{' '}
            {singles.filter((q) => examAnswers[q.id] === q.answer).length} / {singles.length} 题
          </div>
        </div>
      )}

      {singles.length > 0 && (
        <>
          <div className="exam-section-title">
            <span>一、单项选择题</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              每题 6 分，共 {singles.length * 6} 分
            </span>
          </div>
          <div className="q-list">
            {singles.map((q, i) => (
              <QuestionCard
                key={q.id}
                question={q}
                indexLabel={`第 ${i + 1} 题 · 6分`}
                chapterLabel={chapterMap[q.chapterId]}
                status={progress.status[q.id] ?? 'none'}
                bookmarked={!!progress.bookmarks[q.id]}
                selectedOption={examAnswers[q.id]}
                note={progress.notes[q.id] ?? ''}
                forceShowSolution={submitted}
                hideGrading={!submitted}
                onSelectOption={(opt) =>
                  !submitted && setExamAnswers((prev) => ({ ...prev, [q.id]: opt }))
                }
                onToggleStatus={(target) => onToggleStatus(q.id, target)}
                onToggleBookmark={() => onToggleBookmark(q.id)}
                onSaveNote={(t) => onSaveNote(q.id, t)}
              />
            ))}
          </div>
        </>
      )}

      {fills.length > 0 && (
        <>
          <div className="exam-section-title">
            <span>二、填空题</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              每题 7 分，共 {fills.length * 7} 分
            </span>
          </div>
          <div className="q-list">
            {fills.map((q, i) => (
              <div key={q.id}>
                <QuestionCard
                  question={q}
                  indexLabel={`第 ${singles.length + i + 1} 题 · 7分`}
                  chapterLabel={chapterMap[q.chapterId]}
                  status={progress.status[q.id] ?? 'none'}
                  bookmarked={!!progress.bookmarks[q.id]}
                  note={progress.notes[q.id] ?? ''}
                  forceShowSolution={submitted}
                  hideGrading={!submitted}
                  onSelectOption={() => {}}
                  onToggleStatus={(target) => onToggleStatus(q.id, target)}
                  onToggleBookmark={() => onToggleBookmark(q.id)}
                  onSaveNote={(t) => onSaveNote(q.id, t)}
                />
                {submitted && (
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '6px', fontSize: '13px' }}>
                    <span>自评得分：</span>
                    {[0, 3.5, 7].map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={`btn btn-sm ${selfScores[q.id] === v ? 'btn-primary' : ''}`}
                        onClick={() => setSelfScores((p) => ({ ...p, [q.id]: v }))}
                      >
                        {v} 分
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {calcs.length > 0 && (
        <>
          <div className="exam-section-title">
            <span>三、计算与综合证明题</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
              每题 10.5 分，共 {calcs.length * 10.5} 分
            </span>
          </div>
          <div className="q-list">
            {calcs.map((q, i) => (
              <div key={q.id}>
                <QuestionCard
                  question={q}
                  indexLabel={`第 ${singles.length + fills.length + i + 1} 题 · 10.5分`}
                  chapterLabel={chapterMap[q.chapterId]}
                  status={progress.status[q.id] ?? 'none'}
                  bookmarked={!!progress.bookmarks[q.id]}
                  note={progress.notes[q.id] ?? ''}
                  forceShowSolution={submitted}
                  hideGrading={!submitted}
                  onSelectOption={() => {}}
                  onToggleStatus={(target) => onToggleStatus(q.id, target)}
                  onToggleBookmark={() => onToggleBookmark(q.id)}
                  onSaveNote={(t) => onSaveNote(q.id, t)}
                />
                {submitted && (
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '6px', fontSize: '13px' }}>
                    <span>自评得分：</span>
                    {[0, 5, 8, 10.5].map((v) => (
                      <button
                        key={v}
                        type="button"
                        className={`btn btn-sm ${selfScores[q.id] === v ? 'btn-primary' : ''}`}
                        onClick={() => setSelfScores((p) => ({ ...p, [q.id]: v }))}
                      >
                        {v} 分
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
