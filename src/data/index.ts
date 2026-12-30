import { Question, SubjectId, SubjectInfo } from '../types';
import { MATH_SUBJECT } from './math/chapters';
import { MATH_QUESTIONS_1 } from './math/questions1';
import { MATH_QUESTIONS_2 } from './math/questions2';
import { MATH_QUESTIONS_3 } from './math/questions3';
import { PHYSICS_SUBJECT } from './physics/chapters';
import { PHYSICS_QUESTIONS_1 } from './physics/questions1';
import { PHYSICS_QUESTIONS_2 } from './physics/questions2';
import { PHYSICS_QUESTIONS_3 } from './physics/questions3';

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  math: MATH_SUBJECT,
  physics: PHYSICS_SUBJECT,
};

export const ALL_QUESTIONS: Question[] = [
  ...MATH_QUESTIONS_1,
  ...MATH_QUESTIONS_2,
  ...MATH_QUESTIONS_3,
  ...PHYSICS_QUESTIONS_1,
  ...PHYSICS_QUESTIONS_2,
  ...PHYSICS_QUESTIONS_3,
];
