import { useEffect } from "react";
import { X } from "lucide-react";

export interface BlogArticlePreview {
  title: string;
  href: string;
}

interface BlogArticlePopupProps {
  article: BlogArticlePreview;
  onClose: () => void;
}

export function BlogArticlePopup({ article, onClose }: BlogArticlePopupProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-2 sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="blog-popup-title"
        className="flex h-[min(92dvh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
          <h2 id="blog-popup-title" className="truncate text-sm font-bold text-slate-900 sm:text-base">
            {article.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        <iframe
          title={article.title}
          src={`${article.href}?embedded=true`}
          className="min-h-0 w-full flex-1 border-0 bg-white"
        />
      </section>
    </div>
  );
}
