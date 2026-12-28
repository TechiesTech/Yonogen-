import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage.tsx';
import { TermsAndConditionsPage } from './components/TermsAndConditionsPage.tsx';
import { NotFoundPage } from './components/NotFoundPage.tsx';
import { BlogsPage } from './components/BlogsPage.tsx';
import { WorkVisa2027BlogPage } from './components/WorkVisa2027BlogPage.tsx';
import { StudentVisa2027BlogPage } from './components/StudentVisa2027BlogPage.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const app = (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
      <Route path="/blogs" element={<BlogsPage />} />
      <Route path="/blogs/work-visa-requirements-for-indians-2027" element={<WorkVisa2027BlogPage />} />
      <Route path="/blogs/student-visa-documents-checklist-for-indians" element={<StudentVisa2027BlogPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
