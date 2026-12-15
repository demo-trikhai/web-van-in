import { BookOpen, SquarePen } from 'lucide-react';
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { DemoProvider } from './demo-store';
import { Home, ExamCatalog, ClassroomPage, AttemptPage } from './student';
import { ResourcesPage, ResourceDetail, AssistantPage } from './resources';
import { TeacherPage } from './teacher';
import './styles.css';

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return <>
    <a className="skip-link" href="#noi-dung" onClick={(event) => { event.preventDefault(); document.getElementById('noi-dung')?.focus(); }}>Đến nội dung</a>
    <header className="topbar"><div className="shell topbar-inner">
      <Link className="brand" to="/" aria-label="Hiên Văn — trang chủ">
        <span className="brand-mark"><BookOpen /></span><span>Hiên Văn<small>LỚP HỌC NGỮ VĂN</small></span>
      </Link>
      <nav className="nav" aria-label="Menu chính">
        <NavLink to="/" end>Trang chủ</NavLink><NavLink to="/lop">Vào lớp</NavLink>
        <NavLink to="/thi-thu">Thi thử</NavLink><NavLink to="/hoc-lieu">Học liệu</NavLink>
        <NavLink to="/tro-ly">Trợ lý AI</NavLink>
      </nav>
      <NavLink className="button secondary teacher-link" to="/giao-vien"><SquarePen /> Góc giáo viên</NavLink>
    </div></header>
    <main className="shell main" id="noi-dung" tabIndex={-1}>
      <Routes>
        <Route index element={<Home />} />
        <Route path="lop" element={<ClassroomPage />} />
        <Route path="thi-thu" element={<ExamCatalog />} />
        <Route path="lam-bai/:examId" element={<AttemptPage />} />
        <Route path="hoc-lieu" element={<ResourcesPage />} />
        <Route path="hoc-lieu/:resourceId" element={<ResourceDetail />} />
        <Route path="tro-ly" element={<AssistantPage />} />
        <Route path="giao-vien" element={<TeacherPage />} />
        <Route path="*" element={<div className="surface panel"><h1>Trang chưa tồn tại</h1><Link className="text-link" to="/">Về trang chủ</Link></div>} />
      </Routes>
    </main>
    <footer className="footer"><div className="shell"><span><strong>Hiên Văn</strong> · Lớp học Ngữ văn</span><span>Bản trình diễn · Dữ liệu mẫu</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><DemoProvider><Layout /></DemoProvider></HashRouter></StrictMode>);
