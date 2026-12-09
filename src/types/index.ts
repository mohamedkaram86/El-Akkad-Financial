export type Language = 'ar' | 'en';

export type InvestmentSector = 'asset-management' | 'private-equity' | 'capital-markets' | 'advisory';

export type AppRoute =
  | { view: 'home' }
  | { view: 'articles' }
  | { view: 'article'; slug: string }
  | { view: 'glossary' }
  | { view: 'contact' }
  | { view: 'about' }
  | { view: 'faq' }
  | { view: 'privacy' }
  | { view: 'terms' }
  | { view: 'disclaimer' };

export interface DealItem {
  id: string;
  titleAr: string;
  titleEn: string;
  sector: InvestmentSector;
  sectorLabelAr: string;
  sectorLabelEn: string;
  locationAr: string;
  locationEn: string;
  image: string;
  capitalSize: string;
  irr: string;
  holdingPeriod: string;
  statusAr: string;
  statusEn: string;
  highlightAr: string;
  highlightEn: string;
  thesisAr: string;
  thesisEn: string;
  metrics: {
    labelAr: string;
    labelEn: string;
    value: string;
  }[];
}

export interface ExpertProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  credentialsAr: string;
  credentialsEn: string;
  experienceYears: number;
  bioAr: string;
  bioEn: string;
  specialtiesAr: string[];
  specialtiesEn: string[];
}

export interface TestimonialItem {
  id: string;
  quoteAr: string;
  quoteEn: string;
  authorAr: string;
  authorEn: string;
  titleAr: string;
  titleEn: string;
  entityAr: string;
  entityEn: string;
  metricsAr: string;
  metricsEn: string;
}

export interface ConsultationRequest {
  investorType: 'individual' | 'family-office' | 'institution';
  fullName: string;
  email: string;
  phone: string;
  capitalBracket: string;
  targetSector: string;
  preferredContact: 'virtual' | 'call' | 'memo';
  notes: string;
}

export type ArticleCategory = 'sukuk' | 'valuation' | 'ma' | 'hedging';

export interface ArticleSection {
  headingAr: string;
  headingEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  bulletsAr?: string[];
  bulletsEn?: string[];
}

export interface ArticleItem {
  slug: string;
  category: ArticleCategory;
  categoryLabelAr: string;
  categoryLabelEn: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  authorAr: string;
  authorEn: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  image: string;
  pullQuoteAr: string;
  pullQuoteEn: string;
  keyTakeawaysAr: string[];
  keyTakeawaysEn: string[];
  metricsSummary: {
    labelAr: string;
    labelEn: string;
    value: string;
  }[];
  sections: ArticleSection[];
}

export interface FaqItem {
  id: string;
  categoryAr: string;
  categoryEn: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

export interface GlossaryItem {
  id: string;
  termAr: string;
  termEn: string;
  acronym?: string;
  categoryAr: string;
  categoryEn: string;
  definitionAr: string;
  definitionEn: string;
  formulaOrBenchmark?: string;
}
