import React, { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Navbar } from "./Navbar";
import { CallbackModal } from "./Modals";
import { BlogArticlePopup, type BlogArticlePreview } from "./BlogArticlePopup";
import { usePageMeta } from "../hooks/usePageMeta";

export const BlogsPage: React.FC = () => {
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticlePreview | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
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
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          <BlogCard
            category="Student Visa"
            title="Student Visa Documents Checklist for Indians in 2027"
            summary="Documents, proof of funds and visa fees for studying in the USA, UK, Canada, Australia and Germany."
            date="28 Dec 2026"
            readTime="10 min read"
            to="/blogs/student-visa-documents-checklist-for-indians"
            image="https://res.cloudinary.com/droqi9jl3/image/upload/f_auto,q_auto,w_1200,c_scale/v1791485934/photo-1498307833015-e7b400441eb8_tyalhb.avif"
            imageAlt="European canal city representing study abroad"
            onRead={(article) => setSelectedArticle(article)}
          />
          <BlogCard
            category="Work Visa"
            title="Work Visa Requirements for Indians in 2027"
            summary="Documents, eligibility and application steps for the UK, Canada, Australia, Germany and the USA."
            date="28 Dec 2026"
            readTime="12 min read"
            to="/blogs/work-visa-requirements-for-indians-2027"
            image="https://res.cloudinary.com/droqi9jl3/image/upload/f_auto,q_auto,w_1200,c_scale/v1791485837/photo-1506012787146-f92b2d7d6d96_z6w6lz.avif"
            imageAlt="Airplane wing at sunset representing an overseas work journey"
            onRead={(article) => setSelectedArticle(article)}
          />
        </div>
      </main>

      {callbackModalOpen && <CallbackModal isOpen={callbackModalOpen} onClose={() => setCallbackModalOpen(false)} />}
      {selectedArticle && <BlogArticlePopup article={selectedArticle} onClose={() => setSelectedArticle(null)} />}
    </div>
  );
};

function BlogCard({
  category,
  title,
  summary,
  date,
  readTime,
  to,
  image,
  imageAlt,
  onRead,
}: {
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  to: string;
  image: string;
  imageAlt: string;
  onRead: (article: BlogArticlePreview) => void;
}) {
  return (
    <article className="flex flex-col rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
      <div className="relative h-52">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
        <div className="absolute inset-x-6 bottom-5">
          <span className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#710bd3]">
            {category}
          </span>
          <h2 className="mt-3 text-xl font-extrabold leading-tight text-white sm:text-2xl">{title}</h2>
        </div>
      </div>
      <div className="p-7 sm:p-9 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="w-4 h-4" /> {date}</span>
          <span className="inline-flex items-center gap-1.5"><Clock3 className="w-4 h-4" /> {readTime}</span>
        </div>
        <p className="mt-5 text-slate-700 leading-relaxed flex-1">{summary}</p>
        <button
          type="button"
          onClick={() => onRead({ title, href: to })}
          className="mt-7 inline-flex items-center justify-center gap-2 self-start px-6 py-3 rounded-full bg-[#8408FC] text-white text-sm font-bold hover:bg-[#700bd8] transition-colors"
        >
          Read article <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
