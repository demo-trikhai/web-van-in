import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, ClipboardList, Clock3, DoorOpen, FolderOpen, LockKeyhole, Sparkles, SquarePen } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { sampleClassroom } from './demo-data';
import type { Attempt, Exam, Grade } from './demo-data';
import { attemptId, useDemo } from './demo-store';
import { EmptyState, ExamCards, GradeFilter, PageIntro } from './ui';

const quickLinks = [
  { to: '/lop', title: 'Vào lớp bằng PIN', detail: 'Xem đề được giao và bài đã trả.', icon: DoorOpen, tone: 'clay' },
  { to: '/thi-thu', title: 'Thi thử Ngữ văn', detail: 'Luyện đề Đọc hiểu và Viết có đồng hồ.', icon: SquarePen, tone: 'sage' },
  { to: '/hoc-lieu', title: 'Kho học liệu', detail: 'Tìm bài giảng và phiếu luyện theo khối.', icon: FolderOpen, tone: 'gold' },
];

export function Home() {
  const { state } = useDemo();
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo" role="img" aria-label="Một cuốn sách mở trên bàn gỗ dưới ánh nắng chiều" />
      <div className="hero-copy">
        <p className="hero-kicker">ĐỌC HIỂU <span>·</span> LUYỆN VIẾT <span>·</span> THI THỬ</p>
        <h1 id="hero-title">Không gian học<br /><em>Ngữ văn.</em></h1>
        <p className="hero-description">Vào lớp, luyện đề và nhận góp ý từ giáo viên. Học liệu và bài luyện Ngữ văn lớp 10–12 trong cùng một thư viện.</p>
        <div className="actions"><Link className="button primary" to="/lop">Vào lớp của em <ArrowRight /></Link><Link className="button inverse" to="/thi-thu">Xem đề thi thử</Link></div>
      </div>
    </section>

    <section className="home-section" aria-labelledby="student-shortcuts">
      <h2 id="student-shortcuts">Dành cho học sinh</h2>
      <div className="card-grid">{quickLinks.map(({ to, title, detail, icon: Icon, tone }) => <Link key={to} className="surface shortcut" to={to}>
        <span className={`tile tile-${tone}`}><Icon /></span><span><strong>{title}</strong><small>{detail}</small></span><ArrowRight className="arrow-small" />
      </Link>)}</div>
    </section>

    <section className="home-section" aria-labelledby="featured-exams">
      <div className="section-heading"><h2 id="featured-exams">Đề luyện nổi bật</h2><Link className="text-link" to="/thi-thu">Tất cả đề thi thử <ArrowRight /></Link></div>
      <ExamCards exams={state.exams.filter((exam) => exam.public).slice(0, 3)} />
    </section>

    <Link className="ai-callout" to="/tro-ly"><span className="tile tile-gold"><Sparkles /></span><span><strong>Hỏi đáp theo học liệu</strong><small>Thử câu hỏi mẫu và mở nguồn được trích dẫn.</small></span><ArrowRight /></Link>
  </>;
}

export function ExamCatalog() {
  const { state } = useDemo();
  const [grade, setGrade] = useState<Grade | 'all'>('all');
  const exams = state.exams.filter((exam) => exam.public && (grade === 'all' || exam.grade === grade));
  return <>
    <PageIntro icon={<SquarePen />} title="Đề thi thử" description="Mỗi đề gồm phần Đọc hiểu và Viết. Đồng hồ chạy khi em bấm bắt đầu." />
    <div className="toolbar"><p className="muted" role="status">{exams.length} đề thi thử</p><GradeFilter value={grade} onChange={setGrade} /></div>
    <ExamCards exams={exams} />
  </>;
}

export function ClassroomPage() {
  const { state, joinClassroom } = useDemo();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const classroom = state.classrooms.find((item) => item.id === state.joinedClassroomId);

  function handleJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = state.classrooms.find((item) => item.pin === pin.trim());
    setError(match ? '' : 'Mã PIN chưa đúng. Hãy kiểm tra lại hoặc dùng mã lớp mẫu.');
    if (match) joinClassroom(match.id);
  }

  return <>
    <PageIntro icon={<DoorOpen />} title="Lớp học của em" description="Vào lớp bằng mã giáo viên cấp để xem bài được giao và nhận xét riêng." />
    {classroom ? <section className="surface panel">
      <div className="section-heading"><div><h2>Lớp {classroom.name}</h2><p className="muted">Minh Anh · Hồ sơ học sinh mẫu</p></div>
        <button className="button secondary" type="button" onClick={() => { setPin(''); joinClassroom(null); }}>Đổi lớp</button></div>
      {classroom.examIds.length ? <div className="records">{classroom.examIds.map((id) => {
        const exam = state.exams.find((item) => item.id === id);
        if (!exam) return null;
        const attempt = state.attempts.find((item) => item.id === attemptId(id, classroom.id));
        const status = attempt?.review ? `Đã trả bài · ${attempt.review.score}/10` : attempt?.submittedAt ? 'Đã nộp · Chờ chấm' : attempt ? 'Đang làm' : 'Chưa làm';
        const action = attempt?.submittedAt ? 'Xem bài nộp' : attempt ? 'Tiếp tục làm' : 'Mở đề';
        return <div className="record" key={id}><div className="record-main"><span className="tile tile-sage"><ClipboardList /></span><div><h3>{exam.title}</h3><p>{exam.minutes} phút · {status}</p></div></div>
          <Link className="button secondary" to={`/lam-bai/${id}?lop=${classroom.id}`}>{action} <ArrowRight /></Link></div>;
      })}</div> : <EmptyState>Lớp chưa có đề được giao.</EmptyState>}
    </section> : <div className="split join-layout">
      <form className="surface panel form-stack" onSubmit={handleJoin}>
        <h2>Nhập mã PIN</h2><label htmlFor="class-pin">Mã lớp</label>
        <input id="class-pin" inputMode="numeric" autoComplete="off" pattern="[0-9]{6}" maxLength={6} placeholder="6 chữ số" value={pin} onChange={(event) => { setPin(event.target.value); setError(''); }} required aria-describedby="pin-tip" />
        <p className="muted" id="pin-tip">Dùng mã lớp mẫu <button className="inline-button" type="button" onClick={() => { setPin(sampleClassroom.pin); setError(''); }}>{sampleClassroom.pin}</button></p>
        <button className="button primary" type="submit">Vào lớp <ArrowRight /></button>{error && <p className="error" role="alert">{error}</p>}
      </form>
      <aside className="surface panel"><h2>Trong lớp có gì?</h2><ul className="check-list"><li><CheckCircle2 /> Đề được giao và thời lượng làm bài</li><li><CheckCircle2 /> Bài nháp và trạng thái nộp</li><li><CheckCircle2 /> Điểm và góp ý khi giáo viên trả bài</li></ul></aside>
    </div>}
  </>;
}

export function AttemptPage() {
  const { state, startAttempt } = useDemo();
  const { examId } = useParams();
  const [params] = useSearchParams();
  const classId = params.get('lop');
  const room = state.classrooms.find((item) => item.id === classId && item.id === state.joinedClassroomId);
  const exam = state.exams.find((item) => item.id === examId);
  const back = classId ? '/lop' : '/thi-thu';
  const allowed = exam && (classId ? room?.examIds.includes(exam.id) : exam.public);

  if (!exam || !allowed) return <EmptyState>Đề này chưa mở cho em. <Link className="text-link" to={back}>Quay lại danh sách</Link></EmptyState>;

  const attempt = state.attempts.find((item) => item.id === attemptId(exam.id, classId));
  return <>
    <Link className="text-link back-link" to={back}><ArrowLeft /> {classId ? 'Về lớp' : 'Về đề thi thử'}</Link>
    <PageIntro icon={<BookOpenText />} title={exam.title} description={`${room ? `Lớp ${room.name}` : `Thi thử lớp ${exam.grade}`} · ${exam.minutes} phút · Đọc hiểu và Viết`} />
    {attempt?.submittedAt ? <AttemptResult attempt={attempt} /> : attempt ? <WritingWorkspace key={attempt.id} attempt={attempt} exam={exam} /> : <section className="surface panel form-stack exam-intro">
      <h2>Trước khi bắt đầu</h2><p>{exam.description}</p>
      <ul className="check-list"><li><Clock3 /> Đồng hồ bắt đầu khi em mở lượt làm bài.</li><li><CheckCircle2 /> Nội dung đang gõ được giữ trong trình duyệt.</li><li><LockKeyhole /> Sau khi nộp bài, em có thể xem lại phần đã viết.</li></ul>
      <button className="button primary" type="button" onClick={() => startAttempt(exam, classId)}>Bắt đầu làm bài <ArrowRight /></button>
    </section>}
  </>;
}

function AttemptResult({ attempt }: { attempt: Attempt }) {
  return <div className="split">
    <section className="surface panel prose"><div className="tags"><span className="tag tag-sage">Đã nộp bài</span></div><h2>Bài làm của em</h2><h3>Đọc hiểu</h3><p>{attempt.answers.reading || 'Chưa có câu trả lời.'}</p><h3>Viết</h3><p>{attempt.answers.writing || 'Chưa có bài viết.'}</p></section>
    <section className="surface panel prose"><h2>Kết quả</h2>{attempt.review ? <><p className="score-display">{attempt.review.score}<small> / 10</small></p><p>{attempt.review.note}</p></> : <p className="muted">Đang chờ giáo viên chấm và công bố nhận xét.</p>}</section>
  </div>;
}

function WritingWorkspace({ exam, attempt }: { exam: Exam; attempt: Attempt }) {
  const { saveAnswer, submitAttempt } = useDemo();
  const [now, setNow] = useState(Date.now);
  const confirm = useRef<HTMLDialogElement>(null);
  const seconds = Math.max(0, Math.ceil((attempt.expiresAt - now) / 1000));
  const minutesText = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secondsText = String(seconds % 60).padStart(2, '0');
  const wordCount = attempt.answers.writing.trim().split(/\s+/).filter(Boolean).length;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <>
    <div className="toolbar exam-toolbar"><span className="timer" aria-label="Thời gian còn lại"><Clock3 /><span role="timer">{minutesText}:{secondsText}</span></span><span className="muted" role="status">{seconds ? 'Bản nháp được giữ trên thiết bị này.' : 'Đã hết thời gian. Em có thể nộp phần đã viết.'}</span></div>
    <div className="split exam-grid">
      <article className="surface panel prose"><span className="tag tag-clay">Ngữ liệu</span><blockquote>{exam.passage}</blockquote><h3>Đọc hiểu · 4 điểm</h3><p>{exam.reading}</p><h3>Viết · 6 điểm</h3><p>{exam.writing}</p></article>
      <form className="surface panel form-stack" onSubmit={(event) => { event.preventDefault(); confirm.current?.showModal(); }}>
        <h2>Bài làm</h2>
        <label htmlFor="reading-answer">Câu trả lời Đọc hiểu</label><textarea id="reading-answer" rows={4} readOnly={!seconds} required={Boolean(seconds)} value={attempt.answers.reading} onChange={(event) => saveAnswer(attempt.id, 'reading', event.target.value)} />
        <label htmlFor="writing-answer">Bài viết</label><textarea id="writing-answer" rows={9} readOnly={!seconds} required={Boolean(seconds)} value={attempt.answers.writing} onChange={(event) => saveAnswer(attempt.id, 'writing', event.target.value)} />
        <p className="muted">{wordCount} từ</p><button className="button primary" type="submit">Nộp bài mẫu <ArrowRight /></button>
      </form>
    </div>
    <dialog className="dialog" ref={confirm} aria-labelledby="confirm-title"><div className="panel form-stack"><h2 id="confirm-title">Nộp bài làm?</h2><p>Giáo viên sẽ nhìn thấy bài mẫu ở mục Chấm và trả bài.</p>
      <div className="actions"><button className="button secondary" type="button" onClick={() => confirm.current?.close()}>Kiểm tra lại</button><button className="button primary" type="button" onClick={() => { confirm.current?.close(); submitAttempt(attempt.id); }}>Xác nhận nộp</button></div></div></dialog>
  </>;
}
