/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Language, AppRoute } from './types';
import { ARTICLES_DATA } from './data/articlesData';
import { Navbar } from './components/Navbar';
import { MarketTicker } from './components/MarketTicker';
import { Hero } from './components/Hero';
import { InvestmentSectors } from './components/InvestmentSectors';
import { PortfolioDeals } from './components/PortfolioDeals';
import { ArticlesSection } from './components/ArticlesSection';
import { InvestmentCalculator } from './components/InvestmentCalculator';
import { GovernanceMethodology } from './components/GovernanceMethodology';
import { ConsultationSection } from './components/ConsultationSection';
import { BrochureModal } from './components/BrochureModal';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { GlossaryPage } from './components/GlossaryPage';
import { LegalPages, LegalPageType } from './components/LegalPages';
import { Footer } from './components/Footer';

function parsePathToRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/articles') return { view: 'articles' };
  if (clean.startsWith('/articles/')) {
    const slug = decodeURIComponent(clean.replace('/articles/', ''));
    return { view: 'article', slug };
  }
  if (clean === '/glossary') return { view: 'glossary' };
  if (clean === '/contact') return { view: 'contact' };
  if (clean === '/about') return { view: 'about' };
  if (clean === '/faq') return { view: 'faq' };
  if (clean === '/privacy-policy' || clean === '/privacy') return { view: 'privacy' };
  if (clean === '/terms') return { view: 'terms' };
  if (clean === '/disclaimer') return { view: 'disclaimer' };
  return { view: 'home' };
}

function routeToPath(route: AppRoute): string {
  switch (route.view) {
    case 'articles':
      return '/articles';
    case 'article':
      return `/articles/${route.slug}`;
    case 'glossary':
      return '/glossary';
    case 'contact':
      return '/contact';
    case 'about':
      return '/about';
    case 'faq':
      return '/faq';
    case 'privacy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    case 'disclaimer':
      return '/disclaimer';
    default:
      return '/';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parsePathToRoute(window.location.pathname)
  );

  // Prefill data for the consultation section
  const [consultationPrefill, setConsultationPrefill] = useState<{
    capital?: number;
    years?: number;
    strategy?: string;
  }>({});

  // Handle browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parsePathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document lang, dir, title, canonical, and meta description per route
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    let pageTitle =
      lang === 'ar'
        ? 'مجموعة العقاد للاستشارات والاستثمارات المالية | أبحاث وهندسة مالية'
        : 'El Akkad Financial & Investment Group | Advisory & Financial Research';
    let pageDesc =
      lang === 'ar'
        ? 'مجموعة العقاد للاستشارات والاستثمارات المالية: أبحاث الصكوك، دراسات الجدوى المعتمدة، التقييم المؤسسي، وحاسبات المحفظة الاستثمارية.'
        : 'El Akkad Group provides financial research, Sukuk structuring guides, IVSC valuation frameworks, and interactive financial modeling tools.';

    if (currentRoute.view === 'articles') {
      pageTitle =
        lang === 'ar'
          ? 'الأبحاث والدراسات المالية | مجموعة العقاد'
          : 'Financial Research & Technical Guides | El Akkad Group';
      pageDesc =
        lang === 'ar'
          ? 'مكتبة الأبحاث التحليلية حول هيكلة الصكوك، تقييم الشركات DCF، الفحص النافي للجهالة M&A، والتحوط المالي.'
          : 'Original technical research covering corporate Sukuk, DCF valuation, M&A due diligence, and inflation hedging.';
    } else if (currentRoute.view === 'article') {
      const article = ARTICLES_DATA.find((a) => a.slug === currentRoute.slug);
      if (article) {
        pageTitle = `${lang === 'ar' ? article.titleAr : article.titleEn} | El Akkad Group`;
        pageDesc = lang === 'ar' ? article.excerptAr : article.excerptEn;
      }
    } else if (currentRoute.view === 'glossary') {
      pageTitle =
        lang === 'ar'
          ? 'قاموس المصطلحات المالية والاستثمارية | مجموعة العقاد'
          : 'Financial & Investment Glossary | El Akkad Group';
      pageDesc =
        lang === 'ar'
          ? 'موسوعة المصطلحات المالية وهيكلة الصفقات: WACC و IRR و NPV و DSCR ومعايير IVSC و AAOIFI.'
          : 'Comprehensive definitions of institutional financial metrics, Sukuk structures, M&A covenants, and valuation ratios.';
    } else if (currentRoute.view === 'contact') {
      pageTitle =
        lang === 'ar'
          ? 'تواصل معنا وطلب استشارة مالية | مجموعة العقاد'
          : 'Contact & Financial Advisory Desk | El Akkad Group';
    } else if (currentRoute.view === 'about') {
      pageTitle =
        lang === 'ar'
          ? 'عن مجموعة العقاد للاستشارات والاستثمارات المالية | El Akkad Group'
          : 'About Us | El Akkad Financial & Investment Group';
    } else if (currentRoute.view === 'faq') {
      pageTitle =
        lang === 'ar'
          ? 'الأسئلة الشائعة | مجموعة العقاد للاستشارات المالية'
          : 'Frequently Asked Questions | El Akkad Group';
    } else if (currentRoute.view === 'privacy') {
      pageTitle =
        lang === 'ar'
          ? 'سياسة الخصوصية وملفات الارتباط | مجموعة العقاد'
          : 'Privacy Policy & Advertising Disclosure | El Akkad Group';
    } else if (currentRoute.view === 'terms') {
      pageTitle =
        lang === 'ar'
          ? 'الشروط والأحكام واتفاقية الاستخدام | مجموعة العقاد'
          : 'Terms of Use | El Akkad Group';
    } else if (currentRoute.view === 'disclaimer') {
      pageTitle =
        lang === 'ar'
          ? 'إخلاء المسؤولية المالية والتنظيمية | مجموعة العقاد'
          : 'Financial & Regulatory Disclaimer | El Akkad Group';
    }

    document.title = pageTitle;
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl) {
      metaDescEl.setAttribute('content', pageDesc);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://el-akkad.org${routeToPath(currentRoute)}`);
    }
  }, [lang, currentRoute]);

  const navigateTo = useCallback((route: AppRoute, hash?: string) => {
    const nextPath = routeToPath(route);
    const targetUrl = hash ? `${nextPath}#${hash}` : nextPath;
    if (window.location.pathname !== nextPath || hash) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const scrollToConsultation = () => {
    if (currentRoute.view !== 'home' && currentRoute.view !== 'contact') {
      navigateTo({ view: 'contact' });
      return;
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlanFromCalculator = (capital: number, years: number, strategy: string) => {
    setConsultationPrefill({
      capital,
      years,
      strategy,
    });
    scrollToConsultation();
  };

  const isLegalPage = (view: AppRoute['view']): view is LegalPageType =>
    view === 'about' ||
    view === 'faq' ||
    view === 'privacy' ||
    view === 'terms' ||
    view === 'disclaimer';

  return (
    <div
      className={`min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans ${
        lang === 'ar' ? 'font-arabic' : ''
      }`}
    >
      {/* Top Bar Navigation */}
      <Navbar
        lang={lang}
        currentRoute={currentRoute}
        onToggleLang={handleToggleLang}
        onNavigate={navigateTo}
        onOpenConsultation={scrollToConsultation}
      />

      {/* Live Financial Stock Exchange Ticker Tape */}
      <MarketTicker lang={lang} />

      {/* Main Content View */}
      <main className="flex-1">
        {currentRoute.view === 'home' && (
          <>
            <Hero
              lang={lang}
              onOpenConsultation={scrollToConsultation}
              onOpenBrochure={() => setIsBrochureOpen(true)}
            />

            <InvestmentSectors
              lang={lang}
              onOpenConsultation={scrollToConsultation}
            />

            {/* Editorial Knowledge & Financial Research Hub Showcase */}
            <ArticlesSection
              lang={lang}
              mode="preview"
              onNavigateArticle={(slug) => navigateTo({ view: 'article', slug })}
              onNavigateAllArticles={() => navigateTo({ view: 'articles' })}
              onNavigateGlossary={() => navigateTo({ view: 'glossary' })}
            />

            <PortfolioDeals
              lang={lang}
              onOpenConsultation={scrollToConsultation}
            />

            <InvestmentCalculator
              lang={lang}
              onSelectPlan={handlePlanFromCalculator}
            />

            <GovernanceMethodology lang={lang} />

            <ConsultationSection
              lang={lang}
              prefill={consultationPrefill}
            />
          </>
        )}

        {currentRoute.view === 'articles' && (
          <ArticlesSection
            lang={lang}
            mode="full"
            onNavigateArticle={(slug) => navigateTo({ view: 'article', slug })}
            onNavigateGlossary={() => navigateTo({ view: 'glossary' })}
          />
        )}

        {currentRoute.view === 'article' && (
          <ArticleDetailPage
            lang={lang}
            slug={currentRoute.slug}
            onNavigateHome={() => navigateTo({ view: 'home' })}
            onNavigateAllArticles={() => navigateTo({ view: 'articles' })}
            onNavigateArticle={(slug) => navigateTo({ view: 'article', slug })}
            onOpenConsultation={scrollToConsultation}
          />
        )}

        {currentRoute.view === 'glossary' && (
          <GlossaryPage
            lang={lang}
            onNavigateHome={() => navigateTo({ view: 'home' })}
            onNavigateArticles={() => navigateTo({ view: 'articles' })}
            onOpenConsultation={scrollToConsultation}
          />
        )}

        {currentRoute.view === 'contact' && (
          <div className="bg-neutral-950">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo({ view: 'home' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  {lang === 'ar' ? 'الرئيسية' : 'Home'}
                </a>
                <span aria-hidden="true">/</span>
                <span className="text-neutral-200">
                  {lang === 'ar' ? 'التواصل وطلب استشارة مالية' : 'Contact & Advisory Desk'}
                </span>
              </nav>
            </div>
            <ConsultationSection
              lang={lang}
              prefill={consultationPrefill}
            />
          </div>
        )}

        {isLegalPage(currentRoute.view) && (
          <LegalPages
            lang={lang}
            page={currentRoute.view}
            onNavigateHome={() => navigateTo({ view: 'home' })}
            onOpenConsultation={scrollToConsultation}
            onNavigateLegal={(legalView) => navigateTo({ view: legalView })}
          />
        )}
      </main>

      {/* Corporate Fact Sheet Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
        lang={lang}
      />

      {/* Structured Footer */}
      <Footer
        lang={lang}
        onNavigate={navigateTo}
        onOpenConsultation={scrollToConsultation}
      />
    </div>
  );
}
