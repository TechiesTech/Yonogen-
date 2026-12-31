import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";
import { BlogArticlePopup, type BlogArticlePreview } from "./BlogArticlePopup";

const articles = [
  {
    category: "Student Visa",
    title: "Student Visa Documents Checklist for Indians in 2027",
    description:
      "Documents, proof of funds and visa fees for studying in the USA, UK, Canada, Australia and Germany.",
    readTime: "10 min read",
    href: "/blogs/student-visa-documents-checklist-for-indians",
    image: "https://res.cloudinary.com/droqi9jl3/image/upload/f_auto,q_auto,w_1200,c_scale/v1791485934/photo-1498307833015-e7b400441eb8_tyalhb.avif",
    imageAlt: "European canal city representing study abroad",
  },
  {
    category: "Work Visa",
    title: "Work Visa Requirements for Indians in 2027",
    description:
      "Documents, eligibility and application steps for the UK, Canada, Australia, Germany and the USA.",
    readTime: "12 min read",
    href: "/blogs/work-visa-requirements-for-indians-2027",
    image: "https://res.cloudinary.com/droqi9jl3/image/upload/f_auto,q_auto,w_1200,c_scale/v1791485837/photo-1506012787146-f92b2d7d6d96_z6w6lz.avif",
    imageAlt: "Airplane wing at sunset representing an overseas work journey",
  },
];

export const BlogHighlightsSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticlePreview | null>(null);

  return (
  <>
  <section id="blogs" className="scroll-mt-20 bg-[#fbf8ff] py-14 sm:py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e3c2ff] bg-white px-4 py-1.5 text-xs font-semibold text-[#710bd3]">
          <BookOpen className="h-4 w-4" /> Helpful guides
        </span>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Latest from the <span className="font-editorial-italic">YOLOgen Blog</span>
        </h2>
        <p className="mt-3 text-slate-600">
          Practical visa checklists and guidance for your next step abroad.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.href}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative h-44">
              <img src={article.image} alt={article.imageAlt} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
              <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#710bd3]">
                {article.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-xl font-extrabold leading-snug text-slate-900">{article.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">{article.description}</p>
              <div className="mt-5 flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" /> 28 Dec 2026
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" /> {article.readTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#8408FC] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#700bd8]"
              >
                Read article <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#710bd3] hover:text-[#4a0785]"
        >
          View more blogs <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
  {selectedArticle && (
    <BlogArticlePopup article={selectedArticle} onClose={() => setSelectedArticle(null)} />
  )}
  </>
  );
};
