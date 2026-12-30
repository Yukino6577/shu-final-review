export type SubjectId = 'math' | 'physics';

export type QuestionType = 'single' | 'fill' | 'calc' | 'proof';

export type QuestionSource = '真题' | '课本' | '学习指导' | '考研' | '改编';

export type Difficulty = 1 | 2 | 3;

export type StudyStatus = 'none' | 'mastered' | 'wrong';

export type DiagramId =
  | 'boat-pull'
  | 'conical-pendulum'
  | 'pulley-spring'
  | 'ring-track'
  | 'combo-wheel'
  | 'pv-cycle-tri'
  | 'carnot-cycle'
  | 'wedge-interference'
  | 'double-slit'
  | 'area-volume-2025'
  | 'concave-compare';

export interface KnowledgePoint {
  title: string;
  content: string; // supports $...$ and $$...$$
  highlights?: string[];
  warning?: string;
}

export interface FormulaItem {
  name: string;
  latex: string; // pure LaTeX without outer $$
  note?: string;
}

export interface Chapter {
  id: string; // e.g. 'math-ch1', 'phy-ch14'
  subjectId: SubjectId;
  number: string; // e.g. '第1章', '第14章'
  title: string;
  shortTitle: string;
  scopeNote?: string;
  examWeight: '高频必考' | '重点掌握' | '常规考点';
  summary: string;
  knowledgePoints: KnowledgePoint[];
  formulas: FormulaItem[];
  pitfalls: string[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  type: QuestionType;
  source: QuestionSource;
  sourceDetail: string; // e.g. '2025-2026秋A #1', '《高等数学》上册第3章习题'
  difficulty: Difficulty;
  tags: string[];
  prompt: string; // supports $...$ and $$...$$
  options?: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  answer: string; // for single: 'A' | 'B' | 'C' | 'D'; for others: short final answer with math
  analysis: string; // full step-by-step solution
  keyTakeaway?: string;
  diagram?: DiagramId;
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  textbook: string;
  scopeDesc: string;
  excludeNotice: string;
  chapters: Chapter[];
}

export interface UserProgress {
  status: Record<string, StudyStatus>; // questionId -> mastered | wrong
  bookmarks: Record<string, boolean>; // questionId -> true
  answers: Record<string, string>; // questionId -> selected option for MCQ
  notes: Record<string, string>; // questionId -> personal note
  readChapters: Record<string, boolean>; // chapterId -> reviewed summary
  mockHistory: MockRecord[];
}

export interface MockRecord {
  id: string;
  date: string;
  subjectId: SubjectId;
  score: number;
  total: number;
  durationSec: number;
  questionCount: number;
}
