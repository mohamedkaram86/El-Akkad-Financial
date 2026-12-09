import React, { useState, useMemo } from 'react';
import { Language, ArticleCategory, ArticleItem } from '../types';
import { ARTICLES_DATA } from '../data/articlesData';
import { BookOpen, Search, ArrowLeft, ArrowRight, Clock, Calendar, FileText } from 'lucide-react';

interface ArticlesSectionProps {
  lang: Language;
  mode?: 'preview' | 'full';
  onNavigateArticle: (slug: string) => void;
  onNavigateAllArticles?: () => void;
  onNavigateGlossary?: () => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  lang,
  mode = 'preview',
  onNavigateArticle,
  onNavigateAllArticles,
  onNavigateGlossary,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { id: 'all' | ArticleCategory; labelAr: string; labelEn: string }[] = [
    { id: 'all', labelAr: 'جميع الأبحاث والدراسات', labelEn: 'All Research & Guides' },
    { id: 'sukuk', labelAr: 'هيكلة الصكوك والائتمان', labelEn: 'Sukuk & Capital Structure' },
    { id: 'valuation', labelAr: 'التقييم ودراسات الجدوى', labelEn: 'Valuation & Feasibility' },
    { id: 'ma', labelAr: 'الاندماج والاستحواذ والائتمان', labelEn: 'M&A & Credit Risk' },
    { id: 'hedging', labelAr: 'التحوط وتخصيص الأصول', labelEn: 'Hedging & Wealth Governance' },
  ];

  const filteredArticles = useMemo(() => {
    return ARTICLES_DATA.filter((article) => {
      const matchesCat = selectedCategory === 'all' || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        article.titleAr.toLowerCase().includes(q) ||
        article.titleEn.toLowerCase().includes(q) ||
        article.excerptAr.toLowerCase().includes(q) ||
        article.excerptEn.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleLinkClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    onNavigateArticle(slug);
  };

  const renderArticleMeta = (article: ArticleItem) => (
    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
      <span className="font-semibold text-amber-400">
        {lang === 'ar' ? article.categoryLabelAr : article.categoryLabelEn}
      </span>
      <span aria-hidden="true" className="text-neutral-600">·</span>
      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
        <Calendar className="w-3 h-3 text-neutral-500" />
        {article.publishedAt}
      </span>
      <span aria-hidden="true" className="text-neutral-600">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="w-3 h-3 text-neutral-500" />
        {article.readTimeMinutes} {lang === 'ar' ? 'دقائق قراءة' : 'min read'}
      </span>
    </div>
  );

  if (mode === 'preview') {
    const leadArticle = ARTICLES_DATA[0];
    const secondaryArticles = ARTICLES_DATA.slice(1, 4);

    return (
      <section id="insights" className="py-24 bg-neutral-950 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase mb-2">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>{lang === 'ar' ? 'مركز الأبحاث والمعرفة المالية' : 'Financial Research & Knowledge Hub'}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {lang === 'ar'
                  ? 'أبحاث استثمارية متخصصة ودراسات تطبيقية'
                  : 'Original Financial Research & Institutional Guides'}
              </h2>
              <p className="mt-3 text-neutral-400 text-sm sm:text-base leading-relaxed">
                {lang === 'ar'
                  ? 'مقالات تحليلية محكّمة وأدلة عملية حول هيكلة الصكوك، التقييم المالي IVSC، فحص صفقات الاستحواذ، والتحوط من تقلبات الأسواق.'
                  : 'Peer-grade analytical guides covering Sukuk structuring, IVSC enterprise valuation, M&A due diligence, and macro hedging protocols.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-auto">
              {onNavigateGlossary && (
                <a
                  href="/glossary"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateGlossary();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-neutral-200 hover:text-amber-300 bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 rounded-xl transition-colors"
                >
                  <span>{lang === 'ar' ? 'قاموس المصطلحات المالية' : 'Financial Glossary'}</span>
                </a>
              )}
              {onNavigateAllArticles && (
                <a
                  href="/articles"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateAllArticles();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
                >
                  <span>{lang === 'ar' ? 'تصفح جميع الأبحاث والمقالات' : 'Browse All Research Articles'}</span>
                  {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </a>
              )}
            </div>
          </div>

          {/* Editorial Grid: 1 Lead Report + 3 Secondary Features */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Story (7 cols) */}
            <article className="lg:col-span-7 bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors group">
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-900 relative">
                  <img
                    src={leadArticle.image}
                    alt={lang === 'ar' ? leadArticle.titleAr : leadArticle.titleEn}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />
                </div>

                <div className="p-6 sm:p-8">
                  {renderArticleMeta(leadArticle)}
                  <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white leading-snug group-hover:text-amber-300 transition-colors">
                    <a
                      href={`/articles/${leadArticle.slug}`}
                      onClick={(e) => handleLinkClick(e, leadArticle.slug)}
                    >
                      {lang === 'ar' ? leadArticle.titleAr : leadArticle.titleEn}
                    </a>
                  </h3>
                  <p className="mt-3 text-sm text-neutral-300 leading-relaxed max-w-prose">
                    {lang === 'ar' ? leadArticle.excerptAr : leadArticle.excerptEn}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                <span className="text-xs text-neutral-400">
                  {lang === 'ar' ? leadArticle.authorAr : leadArticle.authorEn}
                </span>
                <a
                  href={`/articles/${leadArticle.slug}`}
                  onClick={(e) => handleLinkClick(e, leadArticle.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
                >
                  <span>{lang === 'ar' ? 'قراءة الدراسة الكاملة' : 'Read Full Research'}</span>
                  {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </a>
              </div>
            </article>

            {/* Secondary Stack (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {secondaryArticles.map((article) => (
                <article
                  key={article.slug}
                  className="p-5 sm:p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col justify-between group"
                >
                  <div>
                    {renderArticleMeta(article)}
                    <h3 className="mt-2.5 text-base sm:text-lg font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                      <a
                        href={`/articles/${article.slug}`}
                        onClick={(e) => handleLinkClick(e, article.slug)}
                      >
                        {lang === 'ar' ? article.titleAr : article.titleEn}
                      </a>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-relaxed line-clamp-2">
                      {lang === 'ar' ? article.excerptAr : article.excerptEn}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-800/70 flex items-center justify-between">
                    <span className="text-[11px] text-neutral-500">
                      {lang === 'ar' ? article.authorAr : article.authorEn}
                    </span>
                    <a
                      href={`/articles/${article.slug}`}
                      onClick={(e) => handleLinkClick(e, article.slug)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      <span>{lang === 'ar' ? 'قراءة المقال' : 'Read Guide'}</span>
                      {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Full Knowledge Hub Page View (/articles)
  return (
    <section className="py-16 sm:py-20 bg-neutral-950 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Hero Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase mb-3">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>{lang === 'ar' ? 'المكتبة التحليلية والأبحاث' : 'Institutional Research Archive'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {lang === 'ar'
              ? 'الأبحاث والدراسات المالية المتخصصة'
              : 'Financial Advisory Research & Technical Guides'}
          </h1>
          <p className="mt-4 text-neutral-300 text-sm sm:text-base leading-relaxed">
            {lang === 'ar'
              ? 'منهجيات تطبيقية وأطر تحليلية محدثة تساعد الشركات والمكاتب العائلية والمستثمرين على اتخاذ قرارات تمويلية واستثمارية مبنية على المعرفة الكمية والحوكمة.'
              : 'Up-to-date analytical frameworks empowering corporates, family offices, and investors to structure transactions, evaluate solvency, and allocate capital under disciplined governance.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-neutral-800">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-amber-400 text-neutral-950 border-amber-400'
                    : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {lang === 'ar' ? cat.labelAr : cat.labelEn}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className={`w-4 h-4 text-neutral-500 absolute top-1/2 -translate-y-1/2 ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث في الأبحاث والمواضيع...' : 'Search research topics...'}
              className={`w-full py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 ${
                lang === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center bg-neutral-900/40 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400 text-sm">
              {lang === 'ar'
                ? 'لم يتم العثور على مقالات مطابقة لعبارة البحث الحالية.'
                : 'No research articles matched your current filter.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, index) => (
              <article
                key={article.slug}
                className={`bg-neutral-900/50 border border-neutral-800 hover:border-amber-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors group ${
                  index === 0 && filteredArticles.length > 2 ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className={`${index === 0 && filteredArticles.length > 2 ? 'aspect-[21/9]' : 'aspect-[16/9]'} w-full overflow-hidden bg-neutral-900 relative`}>
                    <img
                      src={article.image}
                      alt={lang === 'ar' ? article.titleAr : article.titleEn}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />
                  </div>

                  <div className="p-6">
                    {renderArticleMeta(article)}
                    <h2 className="mt-3 text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                      <a
                        href={`/articles/${article.slug}`}
                        onClick={(e) => handleLinkClick(e, article.slug)}
                      >
                        {lang === 'ar' ? article.titleAr : article.titleEn}
                      </a>
                    </h2>
                    <p className="mt-2.5 text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {lang === 'ar' ? article.excerptAr : article.excerptEn}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500 truncate max-w-[60%]">
                    {lang === 'ar' ? article.authorAr : article.authorEn}
                  </span>
                  <a
                    href={`/articles/${article.slug}`}
                    onClick={(e) => handleLinkClick(e, article.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 shrink-0"
                  >
                    <span>{lang === 'ar' ? 'قراءة الدراسة' : 'Read Study'}</span>
                    {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
