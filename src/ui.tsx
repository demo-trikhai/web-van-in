import { ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { grades } from './demo-data';
import type { Exam, Grade } from './demo-data';

export function PageIntro({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return <header className="page-intro">
    <div className="intro-main"><span className="tile tile-clay">{icon}</span><div><h1>{title}</h1><p>{description}</p></div></div>
    {action}
  </header>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="surface empty-state">{children}</p>;
}

export function GradeFilter({ value, onChange }: { value: Grade | 'all'; onChange: (grade: Grade | 'all') => void }) {
  return <label className="filter-label">Khối lớp<select value={value} onChange={(event) => onChange(event.target.value as Grade | 'all')}>
    <option value="all">Tất cả khối</option>{grades.map((grade) => <option key={grade} value={grade}>Lớp {grade}</option>)}
  </select></label>;
}

export function ExamCards({ exams }: { exams: Exam[] }) {
  if (!exams.length) return <EmptyState>Chưa có đề phù hợp với bộ lọc.</EmptyState>;
  return <div className="card-grid">{exams.map((exam) => <article className="surface catalog-card" key={exam.id}>
    <div className="tags"><span className="tag tag-clay">Lớp {exam.grade}</span><span className="tag">{exam.topic}</span></div>
    <h3>{exam.title}</h3><p>{exam.description}</p>
    <div className="card-foot"><span className="meta"><Clock3 /> {exam.minutes} phút</span>
      <Link className="text-link" to={`/lam-bai/${exam.id}`} aria-label={`Xem đề ${exam.title}`}>Xem đề <ArrowRight /></Link>
    </div>
  </article>)}</div>;
}
