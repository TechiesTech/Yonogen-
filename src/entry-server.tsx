import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import { NotFoundPage } from './components/NotFoundPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsAndConditionsPage } from './components/TermsAndConditionsPage';
import { BlogsPage } from './components/BlogsPage';
import { WorkVisa2027BlogPage } from './components/WorkVisa2027BlogPage';
import { StudentVisa2027BlogPage } from './components/StudentVisa2027BlogPage';

export function render(url: string) {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/work-visa-requirements-for-indians-2027" element={<WorkVisa2027BlogPage />} />
        <Route path="/blogs/student-visa-documents-checklist-for-indians" element={<StudentVisa2027BlogPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MemoryRouter>,
  );
}
