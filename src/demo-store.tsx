import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { sampleAttempt, sampleClassroom, sampleExams } from './demo-data';
import type { Answers, Attempt, Classroom, Exam, ExamDraft, Review } from './demo-data';

type DemoState = {
  exams: Exam[];
  classrooms: Classroom[];
  attempts: Attempt[];
  joinedClassroomId: string | null;
};

const storageKey = 'hien-van-react-demo-v1';
const initialState: DemoState = { exams: sampleExams, classrooms: [sampleClassroom], attempts: [sampleAttempt], joinedClassroomId: null };

function loadDemo(): DemoState {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) as DemoState : initialState;
  } catch {
    return initialState;
  }
}

export function attemptId(examId: string, classroomId: string | null) {
  return `${classroomId ?? 'thi-thu'}/${examId}`;
}

function useDemoState() {
  const [state, setState] = useState(loadDemo);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // The demo is usable in memory when local browser storage is unavailable.
    }
  }, [state]);

  function joinClassroom(id: string | null) {
    setState((current) => ({ ...current, joinedClassroomId: id }));
  }

  function addClassroom(name: string) {
    setState((current) => {
      const pin = String(Number(sampleClassroom.pin) + current.classrooms.length);
      const classroom = { id: `class-${pin}`, name, pin, examIds: [] };
      return { ...current, classrooms: [...current.classrooms, classroom] };
    });
  }

  function addExam(draft: ExamDraft) {
    setState((current) => {
      const exam = { ...draft, id: `exam-${current.exams.length + 1}`, description: 'Đề Ngữ văn gồm phần Đọc hiểu và phần Viết.', public: false };
      return { ...current, exams: [...current.exams, exam] };
    });
  }

  function assignExam(classroomId: string, examId: string) {
    setState((current) => ({ ...current, classrooms: current.classrooms.map((classroom) => {
      if (classroom.id !== classroomId || classroom.examIds.includes(examId)) return classroom;
      return { ...classroom, examIds: [...classroom.examIds, examId] };
    }) }));
  }

  function startAttempt(exam: Exam, classroomId: string | null) {
    const id = attemptId(exam.id, classroomId);
    setState((current) => {
      if (current.attempts.some((attempt) => attempt.id === id)) return current;
      const attempt = { id, examId: exam.id, classroomId, author: 'Minh Anh · Bài demo',
        answers: { reading: '', writing: '' }, expiresAt: Date.now() + exam.minutes * 60_000, submittedAt: null, review: null };
      return { ...current, attempts: [...current.attempts, attempt] };
    });
  }

  function saveAnswer(id: string, field: keyof Answers, value: string) {
    setState((current) => ({ ...current, attempts: current.attempts.map((attempt) => {
      if (attempt.id !== id || attempt.submittedAt !== null || attempt.expiresAt <= Date.now()) return attempt;
      return { ...attempt, answers: { ...attempt.answers, [field]: value } };
    }) }));
  }

  function submitAttempt(id: string) {
    setState((current) => ({ ...current, attempts: current.attempts.map((attempt) => {
      if (attempt.id !== id || attempt.submittedAt !== null) return attempt;
      return { ...attempt, submittedAt: Date.now() };
    }) }));
  }

  function publishReview(id: string, review: Review) {
    setState((current) => ({ ...current, attempts: current.attempts.map((attempt) => {
      if (attempt.id !== id || attempt.submittedAt === null) return attempt;
      return { ...attempt, review };
    }) }));
  }

  return { state, joinClassroom, addClassroom, addExam, assignExam, startAttempt, saveAnswer, submitAttempt, publishReview };
}

const DemoContext = createContext<ReturnType<typeof useDemoState> | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const store = useDemoState();
  return <DemoContext.Provider value={store}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const store = useContext(DemoContext);
  if (!store) throw new Error('DemoProvider is required');
  return store;
}
