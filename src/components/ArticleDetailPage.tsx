import React, { useEffect, useState } from 'react';
import { Language, ArticleItem } from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle2, ShieldAlert, BookOpen } from 'lucide-react';

interface ArticleDetailPageProps {
  lang: Language;
  slug: string;
  onNavigateHome: () => void;
  onNavigateAllArticles: () => void;
  onNavigateArticle: (slug: string) => void;
  onOpenConsultation: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  lang,
  slug,
  onNavigateHome,
  onNavigateAllArticles,
  onNavigateArticle,
  onOpenConsultation,
}) => {
  const [readProgress, setReadProgress] = useState(0);

  const article: ArticleItem =
    ARTICLES_DATA.find((a) => a.slug === slug) || ARTICLES_DATA[0];

  const relatedArticles = ARTICLES_DATA.filter((a) => a.slug !== article.slug).slice(0, 3);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / total) * 100));
      setReadProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  return (
    <article className="bg-neutral-950 min-h-screen pb-20">
      {/* Reading depth progress bar */}
      <div className="fixed top-20 left-0 right-0 h-0.5 bg-neutral-900 z-40">
        <div
          className="h-full bg-amber-400 transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-8"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-amber-400 transition-colors"
          >
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/articles"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAllArticles();
            }}
            className="hover:text-amber-400 transition-colors"
          >
            {lang === 'ar' ? 'الأبحاث والمقالات' : 'Research & Articles'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-neutral-200 truncate max-w-xs sm:max-w-md">
            {lang === 'ar' ? article.titleAr : article.titleEn}
          </span>
        </nav>

        {/* Article Header */}
        <header className="max-w-4xl mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-4">
            <span className="font-bold text-amber-400 uppercase tracking-wider">
              {lang === 'ar' ? article.categoryLabelAr : article.categoryLabelEn}
            </span>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-neutral-500" />
              {lang === 'ar' ? 'نُشر:' : 'Published:'} {article.publishedAt}
            </span>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <span>
              {lang === 'ar' ? 'محدث:' : 'Updated:'} <span className="font-mono">{article.updatedAt}</span>
            </span>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-neutral-500" />
              {article.readTimeMinutes} {lang === 'ar' ? 'دقائق قراءة' : 'min read'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.25] text-balance">
            {lang === 'ar' ? article.titleAr : article.titleEn}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
            {lang === 'ar' ? article.excerptAr : article.excerptEn}
          </p>

          <div className="mt-6 pt-5 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
            <span>{lang === 'ar' ? article.authorAr : article.authorEn}</span>
            <span className="font-mono text-neutral-500">el-akkad.org</span>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="aspect-[21/9] max-h-[420px] w-full rounded-2xl overflow-hidden border border-neutral-800 mb-12 bg-neutral-900">
          <img
            src={article.image}
            alt={lang === 'ar' ? article.titleAr : article.titleEn}
            className="w-full h-full object-cover"
          />
        </div>

        {/* 70/30 Asymmetric Reading Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Prose Column (8 cols) */}
          <div className="lg:col-span-8 max-w-prose space-y-10">
            {/* Editorial Pull Quote (subtle hairline dividers, no thick left bar) */}
            <blockquote className="py-6 border-y border-neutral-800 text-lg sm:text-xl font-semibold text-amber-200/95 leading-relaxed">
              “{lang === 'ar' ? article.pullQuoteAr : article.pullQuoteEn}”
            </blockquote>

            {/* Key Takeaways Summary Box */}
            <div className="p-6 sm:p-7 rounded-2xl bg-neutral-900/50 border border-neutral-800">
              <h2 className="text-sm sm:text-base font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>{lang === 'ar' ? 'الخلاصة التنفيذية والنقاط الرئيسية' : 'Executive Takeaways'}</span>
              </h2>
              <ul className="space-y-3">
                {(lang === 'ar' ? article.keyTakeawaysAr : article.keyTakeawaysEn).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured Body Sections */}
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight pt-2">
                  {lang === 'ar' ? section.headingAr : section.headingEn}
                </h2>
                {(lang === 'ar' ? section.paragraphsAr : section.paragraphsEn).map((p, pIdx) => (
                  <p key={pIdx} className="text-sm sm:text-base text-neutral-300 leading-[1.85]">
                    {p}
                  </p>
                ))}
                {section.bulletsAr && section.bulletsEn && (
                  <ul className="mt-3 space-y-2.5 p-5 rounded-xl bg-neutral-900/30 border border-neutral-800/80">
                    {(lang === 'ar' ? section.bulletsAr : section.bulletsEn).map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-neutral-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Article Educational Disclaimer */}
            <div className="p-5 rounded-xl bg-neutral-900/40 border border-neutral-800 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'تنويه معرفي وتنظيمي: هذه الدراسة التحليلية أُعدت لأغراض التثقيف المالي وشرح المنهجيات المهنية فقط، ولا تمثل عرضاً عاماً أو توصية استثمارية ملزمة قبل دراسة الملاءمة المالية للعميل.'
                  : 'Regulatory & Educational Note: This research brief is published strictly for financial education and analytical methodology illustration and does not constitute a public offering or personalized solicitation.'}
              </p>
            </div>
          </div>

          {/* Margin Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Quantitative Benchmarks Card */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-4">
                {lang === 'ar' ? 'المعايير الكمية في الدراسة' : 'Key Analytical Benchmarks'}
              </h3>
              <dl className="divide-y divide-neutral-800">
                {article.metricsSummary.map((m, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-xs text-neutral-400">
                      {lang === 'ar' ? m.labelAr : m.labelEn}
                    </dt>
                    <dd className="text-xs sm:text-sm font-bold text-white font-mono tabular-nums text-end">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Advisory Callout */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-amber-500/30 space-y-4">
              <h3 className="text-base font-bold text-white">
                {lang === 'ar'
                  ? 'هل تحتاج إلى تطبيق هذه المنهجية على منشأتك أو محفظتك؟'
                  : 'Need to apply this framework to your portfolio or company?'}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'احصل على جلسة استشارية سرية مع فريق الأبحاث والهيكلة المالية في مجموعة العقاد.'
                  : 'Request a confidential technical briefing with the El Akkad Group advisory desk.'}
              </p>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 px-4 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'طلب جلسة استشارية خاصة' : 'Request Private Advisory Briefing'}
              </button>
            </div>

            {/* Related Studies */}
            <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                {lang === 'ar' ? 'دراسات وأبحاث ذات صلة' : 'Related Research Guides'}
              </h3>
              <div className="space-y-4 divide-y divide-neutral-800/80">
                {relatedArticles.map((rel) => (
                  <div key={rel.slug} className="pt-3 first:pt-0">
                    <span className="text-[11px] font-semibold text-amber-400 block mb-1">
                      {lang === 'ar' ? rel.categoryLabelAr : rel.categoryLabelEn}
                    </span>
                    <a
                      href={`/articles/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateArticle(rel.slug);
                      }}
                      className="text-xs sm:text-sm font-semibold text-neutral-200 hover:text-amber-300 leading-snug block transition-colors"
                    >
                      {lang === 'ar' ? rel.titleAr : rel.titleEn}
                    </a>
                  </div>
                ))}
              </div>
              <a
                href="/articles"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateAllArticles();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 pt-2"
              >
                <span>{lang === 'ar' ? 'العودة إلى مكتبة الأبحاث' : 'Back to All Research'}</span>
                {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
