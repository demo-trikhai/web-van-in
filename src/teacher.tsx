import { BookCopy, CheckCircle2, ClipboardCheck, FileUp, Plus, Sparkles, SquarePen, UsersRound } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { emptyDraft, grades, importedDraft, rubric } from './demo-data';
import type { Attempt, ExamDraft } from './demo-data';
import { useDemo } from './demo-store';
import { EmptyState, PageIntro } from './ui';

const sections = [
  { id: 'de', label: 'Ngân hàng đề', icon: BookCopy },
  { id: 'lop', label: 'Quản lý lớp', icon: UsersRound },
  { id: 'cham', label: 'Chấm và trả bài', icon: ClipboardCheck },
];

export function TeacherPage() {
  const [params, setParams] = useSearchParams();
  const section = sections.find((item) => item.id === params.get('muc'))?.id ?? 'de';

  return <>
    <PageIntro icon={<SquarePen />} title="Góc giáo viên" description="Quản lý lớp, chuẩn bị đề và trả nhận xét cho học sinh." action={<span className="tag tag-clay">Dữ liệu mẫu</span>} />
    <nav className="teacher-tabs" aria-label="Công cụ giáo viên">{sections.map(({ id, label, icon: Icon }) => <button type="button" key={id} aria-pressed={section === id} onClick={() => setParams({ muc: id })}><Icon />{label}</button>)}</nav>
    {section === 'de' ? <QuestionBank /> : section === 'lop' ? <TeacherClassrooms /> : <Grading />}
  </>;
}

function QuestionBank() {
  const { state, addExam } = useDemo();
  const [mode, setMode] = useState<'manual' | 'import' | null>(null);
  const [draft, setDraft] = useState<ExamDraft | null>(null);
  const [file, setFile] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  function openEditor(next: 'manual' | 'import') {
    setMode(next);
    setDraft(next === 'manual' ? emptyDraft : null);
    setFile('');
    setNotice('');
    setError('');
  }

  function saveExam(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const trimmed = { ...draft, title: draft.title.trim(), topic: draft.topic.trim(), passage: draft.passage.trim(), reading: draft.reading.trim(), writing: draft.writing.trim() };
    if (!trimmed.title || !trimmed.topic || !trimmed.passage || !trimmed.reading || !trimmed.writing) { setError('Hãy điền nội dung cho tất cả trường của đề.'); return; }
    addExam(trimmed);
    setDraft(null);
    setMode(null);
    setNotice(`Đã lưu đề “${trimmed.title}”. Có thể giao đề ở mục Quản lý lớp.`);
  }

  return <section>
    <div className="section-heading"><h2>Ngân hàng đề</h2><div className="actions"><button type="button" className="button secondary" onClick={() => openEditor('manual')}><Plus /> Soạn đề</button><button type="button" className="button primary" onClick={() => openEditor('import')}><Sparkles /> Nhập đề bằng AI</button></div></div>
    {notice && <p className="notice" role="status"><CheckCircle2 />{notice}</p>}
    {mode && <div className="surface panel editor">
      <div className="section-heading"><h3>{mode === 'manual' ? 'Soạn đề mới' : 'Số hóa đề'}</h3><button className="text-button" type="button" onClick={() => { setMode(null); setDraft(null); }}>Đóng trình soạn</button></div>
      {mode === 'import' && <div className="form-stack import-area"><span className="tag tag-clay">Số hóa đề · Mô phỏng</span><label htmlFor="exam-file">Chọn PDF, Word hoặc ảnh đề</label><input id="exam-file" type="file" accept=".pdf,.docx,.png,.jpg,.jpeg,.webp" onChange={(event) => setFile(event.target.files?.[0]?.name ?? '')} />
        <p className="muted">{file ? `Đã chọn ${file}. Nội dung bên dưới là kết quả nhận diện mẫu.` : 'Có thể thử bản nhận diện dựng sẵn mà không cần chọn tệp.'}</p>
        <button className="button secondary" type="button" onClick={() => { setDraft(importedDraft); setError(''); }}><FileUp /> Xem bản nhận diện mẫu</button></div>}
      {draft && <form className="form-stack" onSubmit={saveExam}>
        {mode === 'import' && <p className="notice"><FileUp /> Cần rà soát dấu câu và thang điểm trước khi lưu đề mẫu.</p>}
        <label htmlFor="draft-title">Tên đề</label><input id="draft-title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} maxLength={140} required />
        <div className="inline-fields"><label className="form-stack">Khối<select value={draft.grade} onChange={(event) => setDraft({ ...draft, grade: event.target.value as ExamDraft['grade'] })}>{grades.map((grade) => <option key={grade}>{grade}</option>)}</select></label>
          <label className="form-stack">Thời lượng (phút)<input type="number" min={1} max={180} value={draft.minutes || ''} onChange={(event) => setDraft({ ...draft, minutes: Number(event.target.value) })} required /></label>
          <label className="form-stack">Chủ đề<input value={draft.topic} onChange={(event) => setDraft({ ...draft, topic: event.target.value })} maxLength={60} required /></label></div>
        <label htmlFor="draft-text">Ngữ liệu</label><textarea id="draft-text" rows={3} value={draft.passage} onChange={(event) => setDraft({ ...draft, passage: event.target.value })} maxLength={6000} required />
        <label htmlFor="draft-reading">Câu Đọc hiểu · 4 điểm</label><textarea id="draft-reading" rows={2} value={draft.reading} onChange={(event) => setDraft({ ...draft, reading: event.target.value })} maxLength={3000} required />
        <label htmlFor="draft-writing">Câu Viết · 6 điểm</label><textarea id="draft-writing" rows={2} value={draft.writing} onChange={(event) => setDraft({ ...draft, writing: event.target.value })} maxLength={3000} required />
        <button className="button primary" type="submit">Lưu đề vào ngân hàng</button>{error && <p className="error" role="alert">{error}</p>}
      </form>}
    </div>}
    <div className="surface records">{state.exams.map((exam) => <div className="record" key={exam.id}><div className="record-main"><span className="tile tile-sage"><BookCopy /></span><div><h3>{exam.title}</h3><p>Lớp {exam.grade} · {exam.minutes} phút · {exam.topic}</p></div></div><span className="tag">{exam.public ? 'Thi thử công khai' : 'Đề trong kho'}</span></div>)}</div>
  </section>;
}

function TeacherClassrooms() {
  const { state, addClassroom, assignExam } = useDemo();
  const [name, setName] = useState('');
  const [classId, setClassId] = useState(state.classrooms[0].id);
  const [examId, setExamId] = useState(state.exams[0].id);
  const [status, setStatus] = useState('');

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    if (state.classrooms.some((item) => item.name.toLowerCase() === trimmed.toLowerCase())) { setStatus('Tên lớp đã tồn tại.'); return; }
    addClassroom(trimmed);
    setName('');
    setStatus(`Đã tạo lớp ${trimmed}. Mã PIN hiển thị trong danh sách.`);
  }

  function assign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const classroom = state.classrooms.find((item) => item.id === classId);
    if (!classroom) return;
    if (classroom.examIds.includes(examId)) { setStatus('Đề này đã được giao cho lớp.'); return; }
    assignExam(classId, examId);
    setStatus(`Đã giao đề mẫu cho lớp ${classroom.name}.`);
  }

  return <>
    {status && <p className="notice" role="status">{status}</p>}
    <div className="split">
      <section className="surface panel"><h2>Danh sách lớp</h2><div className="records flush">{state.classrooms.map((room) => <div className="record" key={room.id}><div><h3>Lớp {room.name}</h3><p>{room.examIds.length} đề đã giao</p></div><span className="tag tag-clay">PIN {room.pin}</span></div>)}</div></section>
      <div className="surface panel">
        <form className="form-stack" onSubmit={create}><h2>Tạo lớp mẫu</h2><label htmlFor="room-name">Tên lớp</label><input id="room-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ví dụ 11A2" maxLength={45} required /><button className="button secondary" type="submit"><Plus /> Tạo lớp và PIN</button></form>
        <form className="form-stack divided" onSubmit={assign}><h2>Giao đề cho lớp</h2><label htmlFor="assign-class">Lớp</label><select id="assign-class" value={classId} onChange={(event) => setClassId(event.target.value)}>{state.classrooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select>
          <label htmlFor="assign-exam">Đề cần giao</label><select id="assign-exam" value={examId} onChange={(event) => setExamId(event.target.value)}>{state.exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.title}</option>)}</select><button className="button primary" type="submit">Giao đề</button></form>
      </div>
    </div>
  </>;
}

function Grading() {
  const { state } = useDemo();
  const submitted = state.attempts.filter((item) => item.submittedAt !== null).reverse();
  const [selected, setSelected] = useState('');
  const attempt = submitted.find((item) => item.id === selected) ?? submitted[0];

  if (!attempt) return <EmptyState>Chưa có bài nộp.</EmptyState>;

  return <div className="split grading-layout">
    <section className="surface panel form-stack"><h2>Bài nộp</h2>
      <label htmlFor="submission">Chọn bài để đọc</label><select id="submission" value={attempt.id} onChange={(event) => setSelected(event.target.value)}>{submitted.map((item) => <option key={item.id} value={item.id}>{item.author} · {state.exams.find((exam) => exam.id === item.examId)?.title}</option>)}</select>
      <div className="prose divided"><span className={`tag ${attempt.review ? 'tag-sage' : 'tag-gold'}`}>{attempt.review ? 'Đã công bố' : 'Chờ chấm'}</span><h3>Đọc hiểu</h3><p>{attempt.answers.reading || 'Phần này chưa có câu trả lời.'}</p><h3>Viết</h3><p>{attempt.answers.writing || 'Phần này chưa có nội dung.'}</p></div>
    </section>
    <GradeEditor key={attempt.id} attempt={attempt} />
  </div>;
}

function GradeEditor({ attempt }: { attempt: Attempt }) {
  const { publishReview } = useDemo();
  const [score, setScore] = useState(attempt.review?.score.toString() ?? '');
  const [note, setNote] = useState(attempt.review?.note ?? '');
  const [showAi, setShowAi] = useState(false);
  const [status, setStatus] = useState('');
  const excerpt = attempt.answers.writing.trim().slice(0, 180);
  const noteExample = 'Hãy kiểm tra xem mỗi dẫn chứng đã được giải thích và liên hệ với luận điểm chưa. Chọn một chi tiết cụ thể để làm rõ ý kiến của em.';

  function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!note.trim()) { setStatus('Hãy nhập nhận xét trước khi công bố.'); return; }
    publishReview(attempt.id, { score: Number(score), note: note.trim() });
    setStatus('Đã công bố kết quả mẫu. Học sinh có thể xem lại trong bài nộp.');
  }

  return <section className="surface panel form-stack">
    <h2>Chấm theo rubric</h2><button className="button secondary" type="button" aria-expanded={showAi} onClick={() => setShowAi(!showAi)}><Sparkles /> {showAi ? 'Ẩn gợi ý mẫu' : 'Xem gợi ý AI mẫu'}</button>
    {showAi && <div className="suggestion"><span className="tag tag-clay">Chấm bài · Mô phỏng</span><div className="rubric">{rubric.map((item) => <div key={item.criterion}><span>{item.criterion}</span><strong>{item.suggested}/{item.max}</strong></div>)}</div>
      {excerpt && <><p className="muted">Đoạn trích từ bài nộp</p><blockquote>{excerpt}{attempt.answers.writing.trim().length > excerpt.length ? '…' : ''}</blockquote></>}
      <p>{noteExample}</p><p className="muted">Điểm là số minh họa để thử thao tác duyệt.</p>
      <button type="button" className="text-button" onClick={() => { setScore(String(rubric.reduce((sum, item) => sum + item.suggested, 0).toFixed(1))); setNote(noteExample); setStatus('Đã điền gợi ý mẫu. Bạn có thể sửa trước khi công bố.'); }}>Điền gợi ý vào phiếu chấm</button>
    </div>}
    <form className="form-stack divided" onSubmit={publish}>
      <label htmlFor="review-score">Điểm giáo viên / 10</label><input id="review-score" type="number" min={0} max={10} step={0.1} value={score} onChange={(event) => setScore(event.target.value)} required />
      <label htmlFor="review-note">Nhận xét cho học sinh</label><textarea id="review-note" rows={4} value={note} onChange={(event) => setNote(event.target.value)} maxLength={2000} required />
      <button type="submit" className="button primary">{attempt.review ? 'Cập nhật bài trả' : 'Công bố bài mẫu'}</button>
      {status && <p className="notice" role="status">{status}</p>}
    </form>
  </section>;
}
