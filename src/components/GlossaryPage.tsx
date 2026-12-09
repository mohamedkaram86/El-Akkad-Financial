import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { GLOSSARY_DATA } from '../data/articlesData';
import { BookMarked, Search, ArrowLeft, ArrowRight } from 'lucide-react';

interface GlossaryPageProps {
  lang: Language;
  onNavigateHome: () => void;
  onNavigateArticles: () => void;
  onOpenConsultation: () => void;
}

export const GlossaryPage: React.FC<GlossaryPageProps> = ({
  lang,
  onNavigateHome,
  onNavigateArticles,
  onOpenConsultation,
}) => {
  const [query, setQuery] = useState('');

  const filteredTerms = useMemo(() => {
    if (!query.trim()) return GLOSSARY_DATA;
    const q = query.toLowerCase();
    return GLOSSARY_DATA.filter(
      (item) =>
        item.termAr.toLowerCase().includes(q) ||
        item.termEn.toLowerCase().includes(q) ||
        (item.acronym && item.acronym.toLowerCase().includes(q)) ||
        item.definitionAr.toLowerCase().includes(q) ||
        item.definitionEn.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="py-14 sm:py-20 bg-neutral-950 min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400 mb-8">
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
              onNavigateArticles();
            }}
            className="hover:text-amber-400 transition-colors"
          >
            {lang === 'ar' ? 'الأبحاث والمقالات' : 'Research & Articles'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-neutral-200">
            {lang === 'ar' ? 'قاموس المصطلحات المالية' : 'Financial Glossary'}
          </span>
        </nav>

        {/* Header */}
        <header className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase mb-3">
            <BookMarked className="w-4 h-4 text-amber-400" />
            <span>{lang === 'ar' ? 'الموسوعة المرجعية للمستثمر' : 'Institutional Reference Encyclopedia'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {lang === 'ar'
              ? 'قاموس المصطلحات المالية وهيكلة الصفقات'
              : 'Financial, Valuation & Structuring Glossary'}
          </h1>
          <p className="mt-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
            {lang === 'ar'
              ? 'شروحات دقيقة ومبسطة لأهم المعايير والمؤشرات المستخدمة في التقييم المؤسسي، هيكلة الصكوك، الفحص النافي للجهالة، وتحوط المحافظ.'
              : 'Clear, institutional-grade definitions for essential metrics and structures used across corporate valuation, Sukuk structuring, M&A diligence, and macro hedging.'}
          </p>
        </header>

        {/* Search Input */}
        <div className="pb-8 mb-10 border-b border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search
              className={`w-4 h-4 text-neutral-500 absolute top-1/2 -translate-y-1/2 ${
                lang === 'ar' ? 'right-3.5' : 'left-3.5'
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث عن مصطلح (مثال: WACC أو صكوك أو IRR)...' : 'Search term (e.g. WACC, Sukuk, IRR)...'}
              className={`w-full py-3 bg-neutral-900 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 ${
                lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>

          <span className="text-xs text-neutral-400 font-mono">
            {filteredTerms.length} {lang === 'ar' ? 'مصطلحاً مالياً' : 'Defined Terms'}
          </span>
        </div>

        {/* Terms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-[11px] font-semibold text-amber-400">
                    {lang === 'ar' ? item.categoryAr : item.categoryEn}
                  </span>
                  {item.acronym && (
                    <span className="text-xs font-mono font-bold text-neutral-300 bg-neutral-950 border border-neutral-800 px-2 py-0.5 rounded">
                      {item.acronym}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-white leading-snug">
                  {lang === 'ar' ? item.termAr : item.termEn}
                </h2>
                <p className="text-xs text-neutral-500 font-mono mt-0.5">
                  {lang === 'ar' ? item.termEn : item.termAr}
                </p>

                <p className="mt-3 text-xs sm:text-sm text-neutral-300 leading-[1.8]">
                  {lang === 'ar' ? item.definitionAr : item.definitionEn}
                </p>
              </div>

              {item.formulaOrBenchmark && (
                <div className="pt-3 border-t border-neutral-800/80 text-[11px] font-mono text-amber-300/90">
                  {item.formulaOrBenchmark}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-neutral-900/60 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-start">
            <h3 className="text-base sm:text-lg font-bold text-white">
              {lang === 'ar'
                ? 'هل تحتاج إلى تطبيق هذه المعايير في تقييم شركتك أو صفقتك القادمة؟'
                : 'Need help applying these metrics to a corporate valuation or transaction?'}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400">
              {lang === 'ar'
                ? 'تواصل مع الفريق الاستشاري للحصول على نموذج تقييم ودراسة جدوى معتمدة.'
                : 'Schedule a confidential briefing with our financial advisory desk.'}
            </p>
          </div>
          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer shrink-0 inline-flex items-center gap-2"
          >
            <span>{lang === 'ar' ? 'طلب استشارة مالية' : 'Request Advisory'}</span>
            {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </section>
  );
};
