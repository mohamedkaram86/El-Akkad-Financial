import React, { useState } from 'react';
import { Language } from '../types';
import { FAQ_DATA } from '../data/articlesData';
import {
  ShieldCheck,
  FileText,
  Scale,
  HelpCircle,
  Building2,
  ChevronDown,
  Mail,
  ArrowLeft,
  ArrowRight,
  Lock,
  CheckCircle2,
} from 'lucide-react';

export type LegalPageType = 'about' | 'faq' | 'privacy' | 'terms' | 'disclaimer';

interface LegalPagesProps {
  lang: Language;
  page: LegalPageType;
  onNavigateHome: () => void;
  onOpenConsultation: () => void;
  onNavigateLegal: (page: LegalPageType) => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({
  lang,
  page,
  onNavigateHome,
  onOpenConsultation,
  onNavigateLegal,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_DATA[0].id);

  const pageMeta: Record<LegalPageType, { titleAr: string; titleEn: string; kickerAr: string; kickerEn: string }> = {
    about: {
      titleAr: 'عن مجموعة العقاد للاستشارات والاستثمارات المالية',
      titleEn: 'About El Akkad Financial & Investment Group',
      kickerAr: 'الهوية المؤسسية والمنهجية الاستشارية',
      kickerEn: 'Institutional Identity & Advisory Methodology',
    },
    faq: {
      titleAr: 'الأسئلة الشائعة والإيضاحات الاستشارية',
      titleEn: 'Frequently Asked Questions & Methodology Clarifications',
      kickerAr: 'إجابات شاملة حول الخدمات والحوكمة',
      kickerEn: 'Services, Valuation & Governance FAQ',
    },
    privacy: {
      titleAr: 'سياسة الخصوصية وحماية البيانات وملفات الارتباط',
      titleEn: 'Privacy Policy, Data Protection & Advertising Cookie Disclosure',
      kickerAr: 'الالتزام بالخصوصية وسياسات الإعلانات الرقمية',
      kickerEn: 'Data Confidentiality & Google AdSense Disclosures',
    },
    terms: {
      titleAr: 'الشروط والأحكام واتفاقية استخدام المنصة',
      titleEn: 'Terms of Use & Platform Governance Agreement',
      kickerAr: 'الضوابط القانونية لاستخدام المحتوى والأدوات',
      kickerEn: 'Legal Terms Governing Content & Financial Tools',
    },
    disclaimer: {
      titleAr: 'إخلاء المسؤولية المالية والتنظيمية',
      titleEn: 'Financial, Analytical & Regulatory Disclaimer',
      kickerAr: 'الإفصاح التنظيمي وحدود النمذجة المالية',
      kickerEn: 'Regulatory Disclosures & Modeling Boundaries',
    },
  };

  const currentMeta = pageMeta[page];

  return (
    <section className="py-14 sm:py-20 bg-neutral-950 min-h-[80vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <span className="text-neutral-200">
            {lang === 'ar' ? currentMeta.titleAr : currentMeta.titleEn}
          </span>
        </nav>

        {/* Page Header */}
        <header className="pb-8 mb-10 border-b border-neutral-800">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-400 uppercase mb-3">
            {page === 'about' && <Building2 className="w-4 h-4 text-amber-400" />}
            {page === 'faq' && <HelpCircle className="w-4 h-4 text-amber-400" />}
            {page === 'privacy' && <Lock className="w-4 h-4 text-amber-400" />}
            {page === 'terms' && <FileText className="w-4 h-4 text-amber-400" />}
            {page === 'disclaimer' && <Scale className="w-4 h-4 text-amber-400" />}
            <span>{lang === 'ar' ? currentMeta.kickerAr : currentMeta.kickerEn}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
            {lang === 'ar' ? currentMeta.titleAr : currentMeta.titleEn}
          </h1>
          <p className="mt-3 text-xs text-neutral-500 font-mono">
            {lang === 'ar' ? 'آخر تحديث ومراجعة هيكلية: ديسمبر 2026' : 'Last Structural Review: December 2026'} · el-akkad.org
          </p>
        </header>

        {/* ABOUT US PAGE */}
        {page === 'about' && (
          <div className="space-y-10 text-sm sm:text-base text-neutral-300 leading-[1.85]">
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-4">
              <h2 className="text-xl font-bold text-white">
                {lang === 'ar' ? 'الرسالة المؤسسية ونطاق التخصص' : 'Institutional Mission & Advisory Focus'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تعمل مجموعة العقاد للاستشارات والاستثمارات المالية كبيت خبرة استشاري رقمي مستقل يجمع بين التحليل المالي الكمي، هيكلة الصفقات المؤسسية، وإعداد دراسات الجدوى والتقييم المالي وفق المعايير الدولية (IVSC / IFRS). نركز على تزويد الشركات والمكاتب العائلية والمستثمرين المؤهلين بأدوات تخطيط مالي ومحتوى تحليلي عميق يمكّنهم من اتخاذ قرارات رأسمالية رشيدة.'
                  : 'El Akkad Financial & Investment Group operates as an independent digital financial advisory house combining quantitative modeling, corporate transaction structuring, and certified valuation methodologies aligned with IVSC and IFRS standards. We equip enterprises, family offices, and qualified investors with rigorous analytical guides and decision frameworks.'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'ترتكز عملياتنا الاستشارية حصراً على القنوات الرقمية المؤمنة والنماذج التحليلية المعتمدة، دون ممارسة أعمال الوساطة المباشرة للأوراق المالية أو تلقي ودائع الجمهور، مما يضمن استقلاليتنا الكاملة وتطابق مصالحنا التحليلية مع مصلحة العميل.'
                  : 'Our advisory practice operates exclusively through secure digital channels and transparent analytical frameworks without conflict-prone retail brokerage or deposit-taking activities, preserving complete advisory independence.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  titleAr: 'الدقة الكمية والحوكمة المالية',
                  titleEn: 'Quantitative Rigor & Financial Governance',
                  descAr:
                    'تخضع جميع دراسات الجدوى ونماذج التقييم لاختبارات حساسية متعددة السيناريوهات لضمان مرونة القرارات الاستثمارية أمام تقلبات الفائدة والتضخم.',
                  descEn:
                    'Every feasibility study and valuation model undergoes multi-scenario stress testing to verify resilience against interest rate and inflation swings.',
                },
                {
                  titleAr: 'الشفافية والمعايير التحريرية المستقلة',
                  titleEn: 'Editorial Rigor & Independent Research',
                  descAr:
                    'ننشر عبر مكتبة الأبحاث أدلة مالية محكّمة ومجانية تغطي الصكوك المؤسسية، الفحص النافي للجهالة، وحوكمة الثروات لرفع الوعي المالي المؤسسي في المنطقة.',
                  descEn:
                    'Our research hub publishes original, freely accessible technical guides covering Sukuk structuring, M&A due diligence, and multi-generational IPS governance.',
                },
                {
                  titleAr: 'التوافق الشرعي والمصرفي المعتمد',
                  titleEn: 'Sharia & Institutional Alignment',
                  descAr:
                    'تصميم هياكل صكوك وأدوات ائتمان خاص متوافقة مع الضوابط الشرعية القياسية (AAOIFI) وقابلة للمراجعة من قبل لجان الاعتماد المصرفي.',
                  descEn:
                    'Structuring Sukuk and private credit solutions compatible with AAOIFI Sharia standards and institutional credit underwriting criteria.',
                },
                {
                  titleAr: 'السرية المطلقة للعملاء (NDA)',
                  titleEn: 'Strict Bilateral Confidentiality (NDA)',
                  descAr:
                    'تتم معالجة كافة طلبات الاستشارة المالية الواردة عبر الموقع أو البريد الإلكتروني الرسمي وفق اتفاقيات عدم إفصاح صارمة ومعايير حماية البيانات.',
                  descEn:
                    'All consultation inquiries routed through our portal or official email desk are protected under strict Non-Disclosure Agreements.',
                },
              ].map((card, i) => (
                <div key={i} className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm sm:text-base">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <h3>{lang === 'ar' ? card.titleAr : card.titleEn}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {lang === 'ar' ? card.descAr : card.descEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Digital Contact Bar (No physical addresses) */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {lang === 'ar' ? 'مكتب التواصل الاستشاري الرقمي' : 'Digital Advisory Correspondence'}
                </span>
                <p className="text-sm text-neutral-200 flex items-center gap-2 font-mono">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>mohamed.karam@el-akkad.org</span>
                </p>
              </div>
              <button
                onClick={onOpenConsultation}
                className="px-5 py-3 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                {lang === 'ar' ? 'طلب جلسة استشارية رقمية' : 'Schedule Digital Consultation'}
              </button>
            </div>
          </div>
        )}

        {/* FAQ PAGE */}
        {page === 'faq' && (
          <div className="space-y-8">
            <div className="space-y-4">
              {FAQ_DATA.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen ? 'bg-neutral-900/70 border-amber-500/40' : 'bg-neutral-900/30 border-neutral-800'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <span className="text-[11px] font-semibold text-amber-400 block mb-1">
                          {lang === 'ar' ? item.categoryAr : item.categoryEn}
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
                          {lang === 'ar' ? item.questionAr : item.questionEn}
                        </h2>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-amber-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-neutral-800/80 text-xs sm:text-sm text-neutral-300 leading-[1.85]">
                        {lang === 'ar' ? item.answerAr : item.answerEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-neutral-300">
                {lang === 'ar'
                  ? 'هل لديك استفسار محدد حول هيكلة صفقة أو دراسة جدوى لمشروعك؟'
                  : 'Have a specific question regarding deal structuring or feasibility valuation?'}
              </p>
              <button
                onClick={onOpenConsultation}
                className="px-5 py-2.5 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1.5"
              >
                <span>{lang === 'ar' ? 'تواصل مع المستشار المالي' : 'Ask an Advisor'}</span>
                {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {/* PRIVACY POLICY PAGE */}
        {page === 'privacy' && (
          <div className="space-y-8 text-sm sm:text-base text-neutral-300 leading-[1.85] max-w-prose">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '1. مقدمة والتزام حماية الخصوصية' : '1. Introduction & Privacy Commitment'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تلتزم مجموعة العقاد للاستشارات والاستثمارات المالية عبر موقعها الإلكتروني (el-akkad.org) بحماية خصوصية جميع الزوار والعملاء وبياناتهم الشخصية والمالية. توضح هذه السياسة أنواع المعلومات التي يتم جمعها وكيفية استخدامها ومعالجتها وحقوق الزوار بشأنها.'
                  : 'El Akkad Financial & Investment Group (el-akkad.org) is committed to safeguarding the privacy and financial confidentiality of every visitor and advisory client. This Privacy Policy outlines the data collected, how it is processed, and your rights.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '2. البيانات التي يزودنا بها المستخدم طوعياً' : '2. Information Voluntarily Provided'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'عند تعبئة نموذج طلب الاستشارة المالية أو مراسلتنا عبر البريد الإلكتروني (mohamed.karam@el-akkad.org)، قد نقوم بجمع البيانات التالية حصراً لغرض دراسة طلبكم والرد عليه: الاسم الكامل، البريد الإلكتروني، رقم الهاتف، تصنيف المستثمر، النطاق التقديري لرأس المال، وملاحظات الاستشارة.'
                  : 'When submitting a financial advisory request or writing to mohamed.karam@el-akkad.org, we collect only the information necessary to review and respond to your inquiry: full name, email address, phone number, investor profile, indicative capital bracket, and consultation notes.'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'لا نقوم ببيع أو تأجير أو مشاركة بيانات الاتصال أو التفاصيل المالية الخاصة بالعملاء مع أي جهات تسويقية أو أطراف خارجية غير مصرح لها، وتخضع كافة المراسلات لاتفاقية سرية المعلومات (NDA).'
                  : 'We never sell, rent, or distribute client contact information or mandate details to third-party marketers. All consultation submissions are protected under strict bilateral confidentiality.'}
              </p>
            </section>

            <section className="space-y-3 p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800">
              <h2 className="text-lg sm:text-xl font-bold text-amber-300">
                {lang === 'ar'
                  ? '3. ملفات تعريف الارتباط (Cookies) وإعلانات Google AdSense'
                  : '3. Cookies & Google AdSense Advertising Disclosure'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'يستخدم الموقع ملفات تعريف ارتباط وظيفية أساسية لحفظ تفضيلات اللغة والتصفح. بالإضافة إلى ذلك، قد يستخدم الموقع خدمات طرف ثالث لعرض الإعلانات وتحليل حركة الزيارات، بما في ذلك Google AdSense:'
                  : 'This website uses essential cookies to store language and interface preferences. Additionally, we may partner with third-party advertising providers including Google AdSense:'}
              </p>
              <ul className="space-y-2 text-sm text-neutral-300 list-disc list-inside">
                <li>
                  {lang === 'ar'
                    ? 'تستخدم شركة Google بصفتها مورداً خارجياً ملفات تعريف الارتباط (بما في ذلك ملف DART) لعرض الإعلانات على هذا الموقع استناداً إلى زيارات المستخدمين السابقة لموقعنا والمواقع الأخرى على شبكة الإنترنت.'
                    : 'Third-party vendors, including Google, use cookies (including DART cookies) to serve ads based on a user’s prior visits to this website or other websites on the internet.'}
                </li>
                <li>
                  {lang === 'ar'
                    ? 'يمكّن استخدام ملفات تعريف ارتباط الإعلانات Google وشركاءها من عرض إعلانات متناسبة مع اهتمامات الزوار في قطاع المال والأعمال.'
                    : 'Google’s use of advertising cookies enables it and its partners to serve ads tailored to visitor interests across financial and business topics.'}
                </li>
                <li>
                  {lang === 'ar'
                    ? 'يمكن للزوار تعطيل استخدام الإعلانات المخصصة في أي وقت من خلال زيارة صفحة إعدادات إعلانات Google (adssettings.google.com) أو عبر موقع aboutads.info، كما يمكن ضبط المتصفح لرفض ملفات تعريف الارتباط.'
                    : 'Users may opt out of personalized advertising at any time by visiting Google Ads Settings (adssettings.google.com) or by visiting www.aboutads.info to manage third-party vendor cookies.'}
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '4. ملفات السجل التقنية (Log Files)' : '4. Technical Log Files & Analytics'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'مثل معظم المواقع الاحترافية، تسجل الخوادم بيانات تقنية قياسية لا تحدد الهوية الشخصية مثل نوع المتصفح، الصفحات المزارة، طابع الوقت، ومسار التنقل داخل الموقع لأغراض الأمان وتحسين بنية المحتوى.'
                  : 'Standard server diagnostics record anonymized technical telemetry including browser type, visited paths, timestamps, and referral patterns solely for security integrity and editorial quality improvement.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '5. حقوق المستخدم والتواصل بشأن الخصوصية' : '5. User Data Rights & Contact Desk'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'يحق لأي مستخدم طلب الاطلاع على بياناته المرسلة عبر نماذج الاستشارة أو تعديلها أو حذفها نهائياً عبر التواصل المباشر مع مسؤول الخصوصية على البريد: mohamed.karam@el-akkad.org.'
                  : 'You may request access to, correction of, or permanent deletion of any consultation submission at any time by contacting mohamed.karam@el-akkad.org.'}
              </p>
            </section>
          </div>
        )}

        {/* TERMS OF USE PAGE */}
        {page === 'terms' && (
          <div className="space-y-8 text-sm sm:text-base text-neutral-300 leading-[1.85] max-w-prose">
            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '1. قبول الشروط ونطاق الاستخدام' : '1. Acceptance of Terms'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'بدخولك وتصفحك لموقع مجموعة العقاد للاستشارات والاستثمارات المالية (el-akkad.org)، فإنك تقر بالموافقة على شروط الاستخدام الموضحة أدناه. تهدف المنصة إلى توفير أبحاث مالية، أدلة معرفية، وحاسبات تقديرية، وقناة تواصل رقمية لطلب الاستشارات.'
                  : 'By accessing and browsing el-akkad.org, you agree to be bound by these Terms of Use. This portal provides financial research, educational guides, interactive modeling tools, and a secure digital consultation intake channel.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '2. الملكية الفكرية للمقالات والأبحاث' : '2. Intellectual Property Rights'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'جميع المقالات البحثية، الدراسات، الهياكل التوضيحية، التصاميم البرمجية، والعلامة التجارية "مجموعة العقاد / El Akkad Group" محمية بموجب حقوق الملكية الفكرية. يُسمح بالاطلاع الشخصي والاقتباس المحدود مع ذكر المصدر، ويُحظر إعادة نشر المحتوى تجارياً أو نسخه بشكل آلي دون موافقة خطية مسبقة.'
                  : 'All research articles, analytical frameworks, visual assets, and trademarks of El Akkad Group are protected intellectual property. Personal reference and properly attributed short citations are permitted; bulk scraping or commercial redistribution without written consent is prohibited.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '3. استخدام الأدوات والحاسبات المالية' : '3. Use of Financial Calculators & Interactive Tools'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تعمل حاسبة المحفظة والعائد التراكمي وحاسبة جدوى المشاريع (NPV & WACC) بناءً على معادلات رياضية ومعطيات يدخلها المستخدم لأغراض المحاكاة الأولية. لا تتحمل المنصة أي مسؤولية قانونية أو مالية عن قرارات فردية تُتخذ بالاعتماد الحصري على مخرجات المحاكاة دون مراجعة استشارية متخصصة.'
                  : 'Our Portfolio Modeler and Project Feasibility NPV/WACC calculators compute mathematical outputs based on user inputs strictly for preliminary simulation. El Akkad Group assumes no liability for financial decisions executed solely on indicative calculator figures without bespoke engagement.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '4. التعديلات وتحديث المحتوى' : '4. Amendments & Structural Updates'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تحتفظ مجموعة العقاد بالحق في تحديث المقالات البحثية أو شروط الاستخدام في أي وقت لضمان مواكبة التطورات المالية والتنظيمية. لأي استفسارات قانونية، يرجى مراسلة البريد الرسمي: mohamed.karam@el-akkad.org.'
                  : 'El Akkad Group reserves the right to revise editorial material or platform terms periodically to maintain regulatory and analytical accuracy. Legal inquiries may be sent to mohamed.karam@el-akkad.org.'}
              </p>
            </section>
          </div>
        )}

        {/* FINANCIAL DISCLAIMER PAGE */}
        {page === 'disclaimer' && (
          <div className="space-y-8 text-sm sm:text-base text-neutral-300 leading-[1.85] max-w-prose">
            <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-amber-300 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>
                  {lang === 'ar'
                    ? 'إفصاح جوهري: المحتوى لأغراض تثقيفية واستشارية أولية فقط'
                    : 'Core Disclosure: Educational & Preliminary Analytical Purpose Only'}
                </span>
              </h2>
              <p className="text-sm text-neutral-200">
                {lang === 'ar'
                  ? 'لا يمثل أي مقال أو دراسة حالة أو نموذج حسابي على موقع el-akkad.org طرحاً عاماً للأوراق المالية، أو دعوة للاكتتاب، أو توصية استثمارية شخصية ملزمة، أو خدمة وساطة مالية.'
                  : 'Nothing published on el-akkad.org constitutes a public offering of securities, an investment solicitation, personalized financial advice, or regulated brokerage execution.'}
              </p>
            </div>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '1. عدم ضمان العوائد والمخاطر السوقية' : '1. Non-Guarantee of Returns & Market Risk'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تتضمن كافة الاستثمارات المالية والصفقات المؤسسية درجات متفاوتة من المخاطر، بما في ذلك مخاطر السيولة، وتقلبات أسعار الفائدة، وتغيرات أسعار الصرف، ومخاطر الائتمان. الأداء التاريخي لأي صفقة أو استراتيجية استثمارية لا يعد مؤشراً قطعياً أو ضماناً لتحقيق عوائد مماثلة مستقبلاً.'
                  : 'All capital market instruments and corporate transactions entail inherent financial risks, including liquidity constraints, interest rate fluctuations, FX volatility, and credit exposure. Historical performance figures are indicative benchmarks and do not guarantee future returns.'}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {lang === 'ar' ? '2. الالتزام بالحدود التنظيمية' : '2. Regulatory Scope & Advisory Boundaries'}
              </h2>
              <p>
                {lang === 'ar'
                  ? 'تقتصر أنشطة مجموعة العقاد للاستشارات والاستثمارات المالية على الاستشارات المالية التحليلية، دراسات الجدوى، التقييم المؤسسي، وهيكلة الصفقات بموجب اتفاقيات استشارة مستقلة. يجب على كل مستثمر إجراء فحصه المستقل واستشارة مستشاريه القانونيين والضريبيين قبل إبرام أي التزام مالي.'
                  : 'El Akkad Group restricts its scope strictly to independent financial advisory, feasibility studies, valuation analytics, and corporate structuring under bespoke bilateral mandates. Investors should always perform independent legal, tax, and regulatory due diligence before committing capital.'}
              </p>
            </section>
          </div>
        )}

        {/* Cross-Links Footer Strip inside Legal Pages */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
            {(
              [
                { id: 'about', labelAr: 'عن المجموعة', labelEn: 'About Us', href: '/about' },
                { id: 'faq', labelAr: 'الأسئلة الشائعة', labelEn: 'FAQ', href: '/faq' },
                { id: 'privacy', labelAr: 'سياسة الخصوصية', labelEn: 'Privacy Policy', href: '/privacy-policy' },
                { id: 'terms', labelAr: 'الشروط والأحكام', labelEn: 'Terms of Use', href: '/terms' },
                { id: 'disclaimer', labelAr: 'إخلاء المسؤولية', labelEn: 'Disclaimer', href: '/disclaimer' },
              ] as const
            ).map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateLegal(link.id);
                }}
                className={`transition-colors ${
                  page === link.id ? 'text-amber-400 font-bold' : 'hover:text-white'
                }`}
              >
                {lang === 'ar' ? link.labelAr : link.labelEn}
              </a>
            ))}
          </div>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="text-xs font-semibold text-amber-400 hover:text-amber-300"
          >
            {lang === 'ar' ? 'العودة إلى الصفحة الرئيسية' : 'Return to Home'}
          </a>
        </div>
      </div>
    </section>
  );
};
