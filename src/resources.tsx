import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpenText, Download, FileText, FolderOpen, Search, Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { normalize, resources } from './demo-data';
import type { Grade, Resource } from './demo-data';
import { EmptyState, GradeFilter, PageIntro } from './ui';

const answerExamples = [
  {
    question: 'Làm sao để dùng dẫn chứng? ',
    matches: ['dan chung', 'lap luan', 'luan diem'],
    answer: 'Viết rõ luận điểm, chọn một sự việc hoặc chi tiết cụ thể, rồi giải thích chi tiết ấy làm sáng tỏ ý kiến thế nào. Em có thể thử bỏ dẫn chứng khỏi đoạn văn. Nếu lập luận vẫn y nguyên, hãy bổ sung một câu kết nối dẫn chứng với luận điểm.',
    sources: [{ resourceId: 'luan-diem', sectionId: 'lap-luan' }, { resourceId: 'luan-diem', sectionId: 'dan-chung' }],
  },
  {
    question: 'Phân tích hình ảnh thơ thế nào?',
    matches: ['hinh anh tho', 'doan tho', 'phan tich tho'],
    answer: 'Bắt đầu từ từ ngữ thực sự có trong bài thơ. Đọc cả câu trước và câu sau, rồi giải thích hình ảnh gợi cảm giác gì. Nếu có hai cách hiểu, hãy đối chiếu xem cách nào có căn cứ rõ hơn từ câu chữ.',
    sources: [{ resourceId: 'hinh-anh-tho', sectionId: 'ngu-canh' }, { resourceId: 'hinh-anh-tho', sectionId: 'bai-tap' }],
  },
];

export function ResourcesPage() {
  const [query, setQuery] = useState('');
  const [grade, setGrade] = useState<Grade | 'all'>('all');
  const candidates = resources.filter((resource) => (grade === 'all' || resource.grade === grade)
    && normalize(`${resource.title} ${resource.description} ${resource.category}`).includes(normalize(query.trim())));

  return <>
    <PageIntro icon={<FolderOpen />} title="Kho học liệu" description="Bài giảng, phiếu luyện và hướng dẫn theo từng khối lớp." action={<Link className="button secondary" to="/tro-ly"><Sparkles /> Hỏi trợ lý học liệu</Link>} />
    <div className="toolbar"><label className="search-field"><Search /><input type="search" aria-label="Tìm tài liệu" placeholder="Tìm tên hoặc chủ đề tài liệu…" value={query} onChange={(event) => setQuery(event.target.value)} /></label><GradeFilter value={grade} onChange={setGrade} /></div>
    <p className="muted results-count" role="status">{candidates.length} tài liệu</p>
    {candidates.length ? <div className="card-grid">{candidates.map((resource) => <article className="surface catalog-card" key={resource.id}>
      <div className="tags"><span className="tag tag-gold">Lớp {resource.grade}</span><span className="tag">{resource.category}</span></div><h3>{resource.title}</h3><p>{resource.description}</p>
      <div className="card-foot"><span className="meta"><FileText /> Tài liệu mẫu</span><Link className="text-link" to={`/hoc-lieu/${resource.id}`} aria-label={`Đọc tài liệu ${resource.title}`}>Đọc tài liệu <ArrowRight /></Link></div>
    </article>)}</div> : <EmptyState>Chưa tìm thấy tài liệu phù hợp.</EmptyState>}
  </>;
}

function download(resource: Resource) {
  const sections = resource.sections.map((section) => `${section.title}\n${section.body}`).join('\n\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${resource.title}\n\n${sections}\n`], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${resource.id}.txt`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ResourceDetail() {
  const { resourceId } = useParams();
  const [params] = useSearchParams();
  const sectionId = params.get('muc');
  const resource = resources.find((item) => item.id === resourceId);
  if (!resource) return <EmptyState>Tài liệu này chưa có trong thư viện. <Link className="text-link" to="/hoc-lieu">Về kho học liệu</Link></EmptyState>;
  return <>
    <div className="actions back-link"><Link className="text-link" to="/hoc-lieu"><ArrowLeft /> Về kho học liệu</Link>{sectionId && <Link className="text-link" to="/tro-ly">Về trợ lý học liệu</Link>}</div>
    <PageIntro icon={<BookOpenText />} title={resource.title} description={`Lớp ${resource.grade} · ${resource.category}`} action={<button className="button secondary" type="button" onClick={() => download(resource)}><Download /> Tải bản mẫu</button>} />
    <article className="surface panel document-reader">{resource.sections.map((section) => <section className={section.id === sectionId ? 'quoted-section' : undefined} key={section.id}>
      <h2>{section.title}</h2><p>{section.body}</p>
    </section>)}</article>
  </>;
}

export function AssistantPage() {
  const [query, setQuery] = useState('');
  const [asked, setAsked] = useState('');
  const result = answerExamples.find((item) => item.matches.some((term) => normalize(asked).includes(term)));

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim()) setAsked(query.trim());
  }

  return <>
    <PageIntro icon={<Sparkles />} title="Trợ lý học liệu" description="Đặt câu hỏi rồi mở đúng đoạn học liệu được dùng để trả lời." action={<span className="tag tag-clay">RAG · Mô phỏng</span>} />
    <div className="split assistant-layout">
      <section className="surface panel assistant-box">
        <h2>Em muốn tìm hiểu điều gì?</h2>
        <form className="form-stack" onSubmit={ask}><label htmlFor="assistant-question">Câu hỏi về học liệu</label><textarea id="assistant-question" rows={3} maxLength={450} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ví dụ: Làm sao để dùng dẫn chứng?" required />
          <button className="button primary" type="submit"><Send /> Hỏi theo học liệu</button></form>
        {asked && <div className="assistant-answer" role="status"><p className="asked-question">{asked}</p><h3><Sparkles /> {result ? 'Trả lời minh họa' : 'Chưa có đủ nguồn'}</h3>
          <p>{result?.answer ?? 'Kho mẫu chưa có đoạn tài liệu đủ căn cứ để trả lời câu này. Em có thể thử câu hỏi về dẫn chứng hoặc hình ảnh thơ.'}</p>
          {result && <div className="sources"><h4>Nguồn học liệu</h4>{result.sources.map((source) => {
            const resource = resources.find((item) => item.id === source.resourceId)!;
            const section = resource.sections.find((item) => item.id === source.sectionId)!;
            return <Link className="source-link" key={section.id} to={`/hoc-lieu/${resource.id}?muc=${section.id}`}><FileText /><span><strong>{resource.title}</strong><small>{section.title}</small></span><ArrowUpRight /></Link>;
          })}</div>}
        </div>}
      </section>
      <aside className="surface panel"><h2>Câu hỏi để thử</h2><div className="question-options">
        {[...answerExamples.map((example) => example.question.trim()), 'Hướng dẫn viết phân tích kịch?'].map((question) => <button type="button" key={question} onClick={() => { setQuery(question); setAsked(question); }}>{question}<ArrowRight /></button>)}
      </div><p className="muted">Bản demo dùng câu trả lời và nguồn dựng sẵn từ kho học liệu mẫu.</p></aside>
    </div>
  </>;
}
