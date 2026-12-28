import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Navbar } from "./Navbar";
import { CallbackModal } from "./Modals";
import { usePageMeta } from "../hooks/usePageMeta";

export const BlogsPage: React.FC = () => {
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);

  useEffect(() => window.scrollTo(0, 0), []);
  usePageMeta({
    title: "Visa & Work Abroad Blogs | YOLOgen Consultant",
    description:
      "Read practical guides on work visas, overseas jobs, study abroad and international migration from YOLOgen Consultant.",
    canonical: "https://yologen.in/blogs",
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      <Navbar onOpenCounselling={() => setCallbackModalOpen(true)} />

      <header className="bg-gradient-to-br from-[#8408FC] to-[#5e09aa] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">YOLOgen Journal</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">Visa &amp; Work Abroad Blogs</h1>
          <p className="mt-4 max-w-2xl mx-auto text-white/80 text-base sm:text-lg">
            Clear, practical guides to help you plan study, work and migration decisions with confidence.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <article className="grid lg:grid-cols-[1.05fr_1fr] rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="bg-gradient-to-br from-[#f8f0ff] to-[#ead5ff] min-h-72 lg:min-h-[420px] p-8 sm:p-12 flex items-center">
            <div className="max-w-lg">
              <span className="inline-flex px-3 py-1.5 rounded-full bg-white text-[#710bd3] text-xs font-bold border border-[#e3c2ff]">
                Work Visa
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold leading-tight text-slate-900">
                Work Visa Requirements for Indians in 2027
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Documents, eligibility and application steps for the UK, Canada, Australia, Germany and the USA.
              </p>
            </div>
          </div>
          <div className="p-7 sm:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="w-4 h-4" /> 28 Dec 2026</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 className="w-4 h-4" /> 12 min read</span>
            </div>
            <p className="mt-5 text-slate-700 leading-relaxed">
              Planning to work abroad in 2027? Use this complete country-wise guide to understand visa categories,
              document checklists and the general application process.
            </p>
            <Link
              to="/blogs/work-visa-requirements-for-indians-2027"
              className="mt-7 inline-flex items-center justify-center gap-2 self-start px-6 py-3 rounded-full bg-[#8408FC] text-white text-sm font-bold hover:bg-[#700bd8] transition-colors"
            >
              Read article <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>

      {callbackModalOpen && <CallbackModal isOpen={callbackModalOpen} onClose={() => setCallbackModalOpen(false)} />}
    </div>
  );
};
