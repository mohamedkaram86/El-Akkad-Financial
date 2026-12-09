import { ArticleItem, FaqItem, GlossaryItem } from '../types';
import {
  heroTowerImg,
  financialAnalyticsImg,
  boardroomImg,
  infrastructureImg,
} from './mockData';

export const ARTICLES_DATA: ArticleItem[] = [
  {
    slug: 'sukuk-structuring-guide',
    category: 'sukuk',
    categoryLabelAr: 'هيكلة الصكوك والائتمان',
    categoryLabelEn: 'Sukuk & Private Credit',
    titleAr: 'الدليل الشامل لهيكلة الصكوك المؤسسية وأدوات الدين المتوافقة مع الشريعة',
    titleEn: 'Institutional Guide to Structuring Sharia-Compliant Sukuk & Hybrid Credit Vehicles',
    excerptAr:
      'تحليل فني ومالي متكامل لهياكل الصكوك الاستثمارية (الإجارة والمرابحة والوكالة)، آليات تأسيس الشركات ذات الغرض الخاص (SPV)، وتسعير العوائد لتخفيض تكلفة التمويل للشركات الكبرى.',
    excerptEn:
      'A comprehensive technical and financial framework covering Ijarah, Murabaha, and Wakala Sukuk structures, SPV ring-fencing, credit enhancement, and WACC optimization for corporations.',
    authorAr: 'وحدة أبحاث أسواق الدين — مجموعة العقاد',
    authorEn: 'Debt Capital Research Desk — El Akkad Group',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-01',
    readTimeMinutes: 9,
    image: financialAnalyticsImg,
    pullQuoteAr:
      'نجاح إصدار الصكوك لا يعتمد على العائد الاسمي فحسب، بل على جودة الأصول الضامنة ووضوح التدفقات النقدية القابلة للتتبع القانوني.',
    pullQuoteEn:
      'Successful Sukuk issuance hinges not only on nominal coupon yield, but on the clarity of underlying cash-generating assets and enforceable SPV ring-fencing.',
    keyTakeawaysAr: [
      'اختيار هيكل الصك (إجارة، وكالة بالاستثمار، أو مضاربة) يتبع طبيعة الأصول المتاحة في ميزانية الشركة المصدرة.',
      'فصل الأصول عبر كيان ذي غرض خاص (SPV) يرفع التصنيف الائتماني للإصدار ويخفض هامش المخاطرة بمقدار 120–210 نقطة أساس.',
      'تغطية خدمة الدين (DSCR) لا تقل عن 1.35x تُعد المعيار الأكثر قبولاً لدى الصناديق التقاعدية والمصارف الاستثمارية.',
      'التوافق المبكر مع معايير هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية (AAOIFI) يمنع تأخير الاعتماد الشرعي.'
    ],
    keyTakeawaysEn: [
      'Selecting Ijarah, Wakala, or Mudarabah structures depends directly on tangible asset availability and recurring cash flows.',
      'True-sale or beneficial ownership transfer to an isolated SPV strengthens credit ratings and trims spreads by 120–210 bps.',
      'Maintaining a Debt Service Coverage Ratio (DSCR) above 1.35x remains the benchmark threshold for pension and bank buyers.',
      'Early alignment with AAOIFI Sharia standards avoids late-stage structuring bottlenecks during institutional roadshows.'
    ],
    metricsSummary: [
      { labelAr: 'الوفر التقديري في التكلفة (WACC)', labelEn: 'Typical WACC Savings', value: '120 – 210 bps' },
      { labelAr: 'الحد الأدنى المستهدف لتغطية الدين', labelEn: 'Target Minimum DSCR', value: '1.35x' },
      { labelAr: 'الأجل الشائع للإصدارات المؤسسية', labelEn: 'Standard Institutional Tenor', value: '3 – 7 سنوات' }
    ],
    sections: [
      {
        headingAr: '1. الفلسفة التمويلية للصكوك مقارنة بالسندات التقليدية',
        headingEn: '1. Structural Mechanics: Asset-Backed vs. Conventional Debt',
        paragraphsAr: [
          'تمثل الصكوك المؤسسية شهادات مالية متساوية القيمة تمثل حصصاً شائعة في ملكية أعيان أو منافع أو خدمات أو موجودات مشروع استثماري محدد. وعلى خلاف السندات التقليدية القائمة على مجرد الالتزام الائتماني بسداد أصل الدين مع فائدة، ترتبط الصكوك ارتباطاً عضوياً بأصل حقيقي أو تدفق نقدي قابل للقياس والتحقق.',
          'عندما تلجأ الشركات التشغيلية أو المجموعات القابضة إلى تنويع مصادر التمويل بعيداً عن الاقتراض البنكي قصير الأجل، تمنح الصكوك ميزة استراتيجية مزدوجة: إطالة أمد الاستحقاق ليتطابق مع العمر الاقتصادي للمشاريع الرأسمالية، وتوسيع قاعدة المستثمرين لتشمل الصناديق السيادية والمكاتب العائلية والبنوك الإسلامية والتجارية على حد سواء.'
        ],
        paragraphsEn: [
          'Institutional Sukuk represent certificates of equal value denoting undivided beneficial ownership in tangible assets, usufructs, services, or defined investment portfolios. Unlike pure debt obligations detached from underlying operations, Sukuk structures link investor returns directly to identifiable economic performance.',
          'For growth-stage corporations and holding conglomerates seeking alternatives to short-term bank facilities, Sukuk achieve two strategic goals: matching debt duration to long-lived capital expenditure, and widening liquidity access across Islamic banks, conventional fixed-income funds, and family offices.'
        ]
      },
      {
        headingAr: '2. مقارنة الهياكل الرئيسية: الإجارة والمرابحة والوكالة بالاستثمار',
        headingEn: '2. Selecting the Optimal Contract: Ijarah, Murabaha, or Wakala',
        paragraphsAr: [
          'اختيار الصيغة الفقهية والمالية المناسبة يبدأ بتحليل القوائم المالية للجهة المصدرة وتصنيف موجوداتها:',
          'يُفضل هيكل صكوك الإجارة عند وجود أصول ملموسة عالية القيمة تدر عوائد مستقرة (مثل منشآت البنية التحتية، خطوط الإنتاج الصناعية، أو الأسطول اللوجستي)، إذ يسمح الهيكل بتداول الصكوك في السوق الثانوية بمرونة عالية. أما صكوك الوكالة بالاستثمار فتُستخدم بكفاءة عندما ترغب الشركة في تمويل محفظة متنوعة من الأصول والمنافع دون تقييد كل شريحة بأصل منفرد، مع اشتراط الحفاظ على نسبة الأعيان والمنافع وفق ضوابط AAOIFI.'
        ],
        paragraphsEn: [
          'Choosing the right contractual architecture begins with auditing the issuer balance sheet and asset composition:',
          'Sukuk al-Ijarah suits entities holding high-value tangible assets such as industrial plants, logistics terminals, or energy infrastructure, providing strong tradability on secondary markets. By contrast, Sukuk al-Wakala offers flexibility when backing a blended pool of tangible assets and receivables, provided tangible asset ratios remain compliant with AAOIFI benchmarks throughout the tenor.'
        ],
        bulletsAr: [
          'صكوك الإجارة: مثالية لتمويلات الأصول الرأسمالية طويلة الأجل مع عوائد دورية ثابتة أو متغيرة مربوطة بمؤشر مرجعي.',
          'صكوك الوكالة: مرونة عالية في إحلال الأصول وتعديل المحفظة الضامنة خلال فترة الإصدار.',
          'صكوك المرابحة: مناسبة لتمويل رأس المال العامل وسلاسل التوريد القصيرة، وغالباً ما تكون غير قابلة للتداول في السوق الثانوية إلا ضمن قيود صارمة.'
        ],
        bulletsEn: [
          'Ijarah Sukuk: Optimal for long-term capex financing backed by verifiable tangible operating assets.',
          'Wakala Sukuk: High flexibility for revolving corporate pools and asset substitution covenants.',
          'Murabaha Sukuk: Suited for short-term working capital or trade receivables, subject to secondary trading limits.'
        ]
      },
      {
        headingAr: '3. تأسيس الكيان ذي الغرض الخاص (SPV) وتعزيز الجدارة الائتمانية',
        headingEn: '3. SPV Ring-Fencing and Credit Enhancement Protocols',
        paragraphsAr: [
          'يشكل الكيان ذو الغرض الخاص (Special Purpose Vehicle) حجر الزاوية في حماية حقوق حملة الصكوك؛ حيث يُؤسس بوصفه شركة مستقلة محمية من الإفلاس (Bankruptcy-Remote) تتولى حيازة الأصول أو الحقوق بالنيابة عن المستثمرين وتحصيل العوائد وتوزيعها وفق جدول الأولويات المالية (Cash Waterfall).',
          'لتحقيق تسعير تنافسي يقلل العبء المالي على الشركة المصدرة، يوصي فريق الهيكلة لدينا بدمج آليات تعزيز الائتمان مثل: حساب احتياطي خدمة التوزيعات (DSRA) يغطي ستة أشهر مقدماً، وتعهدات مالية ملزمة تحد من نسبة صافي الدين إلى الأرباح قبل الفوائد والضرائب والإهلاك والاستهلاك (Net Debt / EBITDA).'
        ],
        paragraphsEn: [
          'A bankruptcy-remote Special Purpose Vehicle (SPV) isolates underlying collateral from general operational liabilities of the originator, governing cash distribution via a strict contractual waterfall.',
          'To compress coupon spreads, institutional frameworks incorporate Debt Service Reserve Accounts (DSRA) holding 6 months of scheduled distributions alongside binding leverage covenants capping Net Debt to EBITDA.'
        ]
      },
      {
        headingAr: '4. خطوات التنفيذ الزمنية والامتثال الرقابي',
        headingEn: '4. Execution Roadmap & Regulatory Alignment',
        paragraphsAr: [
          'تستغرق دورة الهيكلة والطرح الخاص عادة بين 10 إلى 16 أسبوعاً من بدء الفحص النافي للجهالة المالي والقانوني وحتى تسوية الإغلاق المالي. وتشمل المرحلة الأولى بناء النموذج المالي واختبارات الضغط (Stress Testing) للتحقق من قدرة التدفقات النقدية على الصمود في حال تراجع الإيرادات بنسبة 20–25%.',
          'في المرحلة النهائية، يتم إعداد نشرة الإصدار أو مذكرة الطرح الخاص (Private Placement Memorandum) وتنسيق جولات العرض مع المستثمرين المؤهلين لتحقيق تغطية اكتتاب مريحة قبل الإغلاق الرسمي.'
        ],
        paragraphsEn: [
          'A typical private Sukuk structuring and placement mandate spans 10 to 16 weeks from initial financial due diligence to settlement. Phase one establishes multi-scenario cash flow stress testing confirming repayment resilience even under a 20–25% revenue drawdown.',
          'Subsequent phases finalize legal documentation, Sharia board certification, and the Private Placement Memorandum (PPM) prior to targeted institutional book-building.'
        ]
      }
    ]
  },
  {
    slug: 'dcf-valuation-ivsc-framework',
    category: 'valuation',
    categoryLabelAr: 'التقييم ودراسات الجدوى',
    categoryLabelEn: 'Valuation & Feasibility',
    titleAr: 'منهجية التقييم المالي للمنشآت وفق معايير IVSC ونمذجة التدفقات النقدية المخصومة (DCF)',
    titleEn: 'Enterprise Valuation Methodology Under IVSC Standards & DCF Modeling',
    excerptAr:
      'كيف تُقيّم الشركات التشغيلية بدقة بعيداً عن المبالغات التسويقية؟ شرح تفصيلي لحساب التدفقات النقدية الحرة، اشتقاق تكلفة رأس المال WACC، ومعالجة القيمة النهائية.',
    excerptEn:
      'How institutional analysts determine fair enterprise value beyond headline multiples: calculating FCFF, deriving WACC with regional risk premiums, and calibrating Terminal Value.',
    authorAr: 'لجنة التقييم المالي ودراسات الجدوى — مجموعة العقاد',
    authorEn: 'Valuation & Feasibility Committee — El Akkad Group',
    publishedAt: '2026-11-10',
    updatedAt: '2026-11-29',
    readTimeMinutes: 10,
    image: boardroomImg,
    pullQuoteAr:
      'القيمة العادلة لأي منشأة لا تُقاس بحجم إيراداتها الحالية فقط، بل بقدرتها المثبتة على توليد تدفقات نقدية حرة تفوق تكلفة رأس مالها.',
    pullQuoteEn:
      'True enterprise value is not measured by top-line revenue alone, but by sustained free cash flow generation above the weighted cost of capital.',
    keyTakeawaysAr: [
      'معايير التقييم الدولية (IVSC) تلزم بالجمع بين نهج الدخل (DCF) ونهج السوق (المضاعفات المقارنة) لتحقيق توازن موضوعي.',
      'حساب التدفق النقدي الحر للشركة (FCFF) يتطلب تحييد المصاريف غير التشغيلية وتعديل التغيرات في رأس المال العامل الصافي.',
      'ينبغي ألا تتجاوز القيمة النهائية (Terminal Value) نسبة 60–70% من إجمالي قيمة المنشأة دون تحليل حساسية دقيق.',
      'معدل النمو الدائم (Terminal Growth Rate) يجب ألا يتجاوز معدل نمو الناتج المحلي الاسمي على المدى الطويل.'
    ],
    keyTakeawaysEn: [
      'IVSC guidelines recommend triangulating Income Approach (DCF) outputs with Market Approach comparable multiples.',
      'Free Cash Flow to Firm (FCFF) must strip out non-recurring items and accurately model Net Working Capital cycles.',
      'Terminal Value exceeding 65–70% of Enterprise Value requires rigorous dual-axis sensitivity matrices.',
      'Perpetuity growth assumptions should remain anchored below long-term nominal GDP growth expectations.'
    ],
    metricsSummary: [
      { labelAr: 'نطاق التقييم المعتمد', labelEn: 'Standard Projection Window', value: '5 – 7 سنوات' },
      { labelAr: 'المعيار المرجعي', labelEn: 'Governing Standard', value: 'IVSC / IFRS 13' },
      { labelAr: 'اختبارات الحساسية المطلوبة', labelEn: 'Required Sensitivity Axes', value: 'WACC × Growth' }
    ],
    sections: [
      {
        headingAr: '1. الأسس المعيارية للتقييم المؤسسي المعتمد',
        headingEn: '1. Foundations of Institutional Enterprise Valuation',
        paragraphsAr: [
          'سواء كان الهدف من التقييم المالي هو التحضير لصفقة استحواذ، أو دخول شريك استراتيجي جديد، أو تقييم حصص ملكية أمام جهات التمويل، فإن الاعتماد على المعايير الدولية للتقييم (IVSC) يضمن حيادية الأرقام وقابليتها للدفاع عنها أمام المراجعين والهيئات الرقابية.',
          'يرتكز التقييم المهني الرصين على التمييز الحاسم بين قيمة المنشأة الإجمالية (Enterprise Value) وقيمة حقوق الملكية (Equity Value)، عبر طرح صافي الديون المحملة بالفوائد وإضافة النقد غير التشغيلي والاستثمارات الفائضة.'
        ],
        paragraphsEn: [
          'Whether preparing for a strategic sale, minority equity raise, or balance sheet audit, adherence to International Valuation Standards (IVSC) guarantees methodological defensibility.',
          'Institutional valuation establishes a clean bridge from Enterprise Value (EV) to Equity Value by deducting interest-bearing debt, preferred claims, and minority interests while adding non-operating cash reserves.'
        ]
      },
      {
        headingAr: '2. اشتقاق التدفقات النقدية الحرة للشركة (FCFF)',
        headingEn: '2. Deriving Free Cash Flow to Firm (FCFF)',
        paragraphsAr: [
          'تبدأ النمذجة الدقيقة من صافي الربح التشغيلي بعد الضريبة (NOPAT)، ثم إضافة بنود الإهلاك والاستهلاك غير النقدية، وطرح النفقات الرأسمالية اللازمة للصيانة والتوسع (CAPEX)، وتعديل الفارق السنوي في رأس المال العامل التشغيلي (ΔNWC).',
          'غالباً ما تقع الأخطاء الفادحة في إهمال متطلبات رأس المال العامل عند نمو المبيعات؛ فالشركة التي تنمو بنسبة 30% سنوياً قد تستهلك جزءاً كبيراً من سيولتها في المخزون والذمم المدينة، مما يقلص التدفق النقدي الحر القابل للتوزيع رغم ارتفاع الأرباح المحاسبية.'
        ],
        paragraphsEn: [
          'Accurate modeling computes Net Operating Profit After Tax (NOPAT), adds back non-cash depreciation and amortization, subtracts maintenance and expansion CAPEX, and adjusts for incremental Net Working Capital changes.',
          'A frequent analytical error is underestimating working capital absorption during rapid revenue expansion: growing sales by 30% often locks substantial liquidity into receivables and inventory, reducing cash conversion.'
        ]
      },
      {
        headingAr: '3. حساب المتوسط المرجح لتكلفة رأس المال (WACC)',
        headingEn: '3. Calibrating the Weighted Average Cost of Capital (WACC)',
        paragraphsAr: [
          'يعبر معدل الخصم (WACC) عن الحد الأدنى للعائد الذي يطلبه مقدمو رأس المال (الدائنون والمساهمون) لتعويضهم عن مخاطر التشغيل والسوق. تُحتسب تكلفة حقوق الملكية باستخدام نموذج تسعير الأصول الرأسمالية المعدل (Modified CAPM) مع إضافة علاوة مخاطر الدولة وعلاوة الحجم للشركات الخاصة غير المدرجة، فضلاً عن خصم عدم السيولة (DLOM) عند الاقتضاء.'
        ],
        paragraphsEn: [
          'WACC reflects the blended minimum hurdle rate demanded by both debt holders and equity investors. Cost of equity incorporates risk-free yields, levered sector beta, equity risk premiums, and—for private entities—calibrated size and illiquidity adjustments.'
        ],
        bulletsAr: [
          'تكلفة الدين بعد الضريبة تعكس الوفورات الضريبية الفعلية في الولاية القضائية للشركة.',
          'الأوزان الترجيحية يجب أن تعكس الهيكل التمويلي المستهدف على المدى الطويل وليس القيم الدفترية التاريخية فقط.',
          'إعداد مصفوفة حساسية ثنائية الأبعاد يوضح نطاق القيمة العادلة عند تغير WACC بمقدار ±1.0%.'
        ],
        bulletsEn: [
          'After-tax cost of debt captures effective statutory tax shield benefits.',
          'Target capital structure weights should align with sustainable long-term leverage rather than distorted historical book values.',
          'Two-way sensitivity tables bracket fair valuation ranges across ±100 bps shifts in WACC and terminal growth.'
        ]
      }
    ]
  },
  {
    slug: 'ma-due-diligence-playbook',
    category: 'ma',
    categoryLabelAr: 'الاندماج والاستحواذ M&A',
    categoryLabelEn: 'M&A Advisory',
    titleAr: 'دليل الفحص المالي والقانوني النافي للجهالة في صفقات الاندماج والاستحواذ (M&A)',
    titleEn: 'Buy-Side & Sell-Side Due Diligence Playbook for M&A Transactions',
    excerptAr:
      'كيف تحمي رأس المال المستثمر من الالتزامات المخفية وتضخم الأرباح المؤقت؟ منهجية فحص جودة الأرباح (QoE)، رأس المال العامل الطبيعي، وصياغة ضمانات عقد البيع.',
    excerptEn:
      'Protecting deal capital against hidden liabilities and non-recurring earnings inflation through Quality of Earnings (QoE) audits, NWC pegging, and SPA protective covenants.',
    authorAr: 'فريق صفقات الاندماج والاستحواذ — مجموعة العقاد',
    authorEn: 'M&A Transactions Desk — El Akkad Group',
    publishedAt: '2026-11-04',
    updatedAt: '2026-11-24',
    readTimeMinutes: 8,
    image: boardroomImg,
    pullQuoteAr:
      'أنجح صفقات الاستحواذ هي تلك التي تكشف الفجوات المحاسبية قبل توقيع العقد النهائي، فتحوّلها من خسائر محتملة إلى تعديلات سعرية مباشرة.',
    pullQuoteEn:
      'The highest-performing acquisitions uncover balance sheet anomalies prior to signing, converting latent risks into direct purchase price adjustments.',
    keyTakeawaysAr: [
      'تقرير جودة الأرباح (QoE) يعزل الإيرادات الاستثنائية غير المتكررة للوصول إلى EBITDA التشغيلي الحقيقي.',
      'تحديد خط الأساس لرأس المال العامل (NWC Peg) يمنع استنزاف سيولة الشركة قبل يوم الإغلاق.',
      'فحص العقود التجارية الكبرى يكشف بنود تغيير الملكية (Change of Control) التي قد تهدد استمرار الإيرادات.',
      'ربط جزء من قيمة الصفقة بأداء مستقبلي (Earn-out) يوائم مصالح البائع والمشتري بعد الاستحواذ.'
    ],
    keyTakeawaysEn: [
      'Quality of Earnings (QoE) analysis strips out one-off windfalls to isolate sustainable recurring EBITDA.',
      'Establishing a normalized Net Working Capital (NWC) peg prevents pre-closing cash extraction.',
      'Contractual audits catch Change-of-Control clauses in key customer or supplier agreements before closing.',
      'Structured Earn-out tranches bridge valuation gaps while keeping seller incentives aligned post-close.'
    ],
    metricsSummary: [
      { labelAr: 'التركيز المحوري', labelEn: 'Primary Audit Pillar', value: 'Quality of Earnings' },
      { labelAr: 'أداة حماية السعر', labelEn: 'Price Protection Tool', value: 'NWC Peg & Escrow' },
      { labelAr: 'مدة الفحص المعتادة', labelEn: 'Typical DD Timeline', value: '4 – 8 أسابيع' }
    ],
    sections: [
      {
        headingAr: '1. ما بعد القوائم المالية المدققة: لماذا لا يكفي التدقيق السنوي؟',
        headingEn: '1. Beyond Statutory Audits: Why Transaction Due Diligence Differs',
        paragraphsAr: [
          'يركز مدقق الحسابات القانوني على مطابقة القوائم للمعايير المحاسبية تاريخياً، بينما يركز مستشار الفحص المالي النافي للجهالة في صفقات الاستحواذ على المستقبل: ما هو التدفق النقدي المستدام الذي سيحصل عليه المشتري فعلياً بعد انتقال الملكية؟',
          'في كثير من الصفقات الإقليمية، تظهر فروقات جوهرية بين الأرباح المعلنة والقدرة التشغيلية الحقيقية نتيجة تأجيل نفقات الصيانة قبل البيع، أو الاعتراف المبكر بالإيرادات، أو المعاملات مع أطراف ذات علاقة بأسعار غير سوقية.'
        ],
        paragraphsEn: [
          'Statutory audits verify historical compliance with accounting standards, whereas buy-side transaction diligence tests forward earnings durability after ownership transfer.',
          'Common normalization adjustments address deferred maintenance prior to sale, aggressive revenue recognition, and related-party leases or supply contracts priced off-market.'
        ]
      },
      {
        headingAr: '2. تحليل جودة الأرباح (QoE) وصافي رأس المال العامل (NWC)',
        headingEn: '2. Quality of Earnings Normalization & Working Capital Pegging',
        paragraphsAr: [
          'يقوم فريق التحليل بمراجعة دفتر الأستاذ العام شهراً بشهر لفترة 36 شهراً سابقة، بهدف تصفية الأرباح قبل الفوائد والضرائب والإهلاك (Adjusted EBITDA) من أرباح بيع الأصول، الدعم الحكومي المؤقت، أو مخصصات الديون المعدومة غير الكافية.',
          'وبالتوازي، يُحدد متوسط رأس المال العامل الطبيعي لآخر 12 شهراً كمرجع ملزم عند الإغلاق؛ فإذا سلم البائع الشركة برأس مال عامل أقل من المرجع، يُخصم الفارق دولاراً بدولار من ثمن الصفقة.'
        ],
        paragraphsEn: [
          'Transaction specialists examine 36 months of monthly general ledger data to normalize EBITDA for asset disposals, temporary subsidies, and under-provisioned receivables.',
          'Simultaneously, setting a trailing 12-month NWC peg ensures sufficient inventory and receivables remain inside the business on closing day via dollar-for-dollar closing adjustments.'
        ]
      },
      {
        headingAr: '3. الفحص القانوني والضريبي وهيكلة الضمانات (Escrow & Reps)',
        headingEn: '3. Legal, Tax Diligence & SPA Protections',
        paragraphsAr: [
          'تتكامل نتائج الفحص المالي مع المراجعة القانونية والضريبية لتحديد الالتزامات المحتملة (مثل القضايا العمالية أو الفروقات الزكوية والضريبية لسنوات لم تُربط نهائياً). وتُترجم هذه النتائج مباشرة إلى بنود الإقرارات والضمانات (Representations & Warranties) وحجز نسبة 10–15% من قيمة الصفقة في حساب ضمان (Escrow Account) لمدة 12 إلى 24 شهراً.'
        ],
        paragraphsEn: [
          'Financial findings feed directly into tax and legal drafting, quantifying unassessed tax exposures or contingent labor liabilities. These translate into tailored Indemnities and a 10–15% Escrow holdback spanning 12–24 months.'
        ]
      }
    ]
  },
  {
    slug: 'inflation-fx-hedging-strategies',
    category: 'hedging',
    categoryLabelAr: 'التحوط وتخصيص الأصول',
    categoryLabelEn: 'Hedging & Allocation',
    titleAr: 'استراتيجيات التحوط من التضخم وتقلبات أسعار الفائدة والعملات للمحافظ المؤسسية',
    titleEn: 'Macro Hedging Protocols: Shielding Portfolios Against Inflation, Rates & FX Volatility',
    excerptAr:
      'كيف تصمم المكاتب العائلية والمؤسسات المالية دروعاً وقائية تحافظ على القوة الشرائية لرأس المال وتوازن بين السيولة النقدية وأدوات العائد المتغير.',
    excerptEn:
      'How family offices and institutional treasuries deploy duration matching, floating-rate credit, currency hedging, and real-cashflow correlation buffers.',
    authorAr: 'وحدة الحوكمة والتحوط المالي — مجموعة العقاد',
    authorEn: 'Risk Governance & Hedging Desk — El Akkad Group',
    publishedAt: '2026-10-27',
    updatedAt: '2026-11-19',
    readTimeMinutes: 8,
    image: infrastructureImg,
    pullQuoteAr:
      'الاحتفاظ بالسيولة النقدية دون تحوط في بيئات التضخم المرتفع يعني تآكلاً صامتاً للقوة الشرائية؛ التحوط الذكي يحول التقلبات إلى استقرار في العائد الحقيقي.',
    pullQuoteEn:
      'Unhedged cash loses purchasing power silently during inflationary cycles; disciplined multi-tier hedging stabilizes real inflation-adjusted returns.',
    keyTakeawaysAr: [
      'حساب العائد الحقيقي يتطلب طرح معدل التضخم الفعلي من العائد الاسمي للمحفظة.',
      'مواءمة آجال الاستحقاق (Duration Matching) تقلص حساسية أدوات الدخل الثابت لتغيرات أسعار الفائدة.',
      'توزيع الأصول بين أدوات دخل متغير العائد وعقود تدفقات مربوطة بمؤشرات التضخم يحفظ القيمة الحقيقية.',
      'التحوط الممنهج للعملات عبر العقود الآجلة أو التوزيع متعدد العملات يحد من صدمات الصرف الأجنبي.'
    ],
    keyTakeawaysEn: [
      'Real return discipline requires measuring net yield strictly after inflation and currency translation effects.',
      'Duration laddering mitigates mark-to-market volatility across interest rate tightening cycles.',
      'Combining floating-rate private credit with inflation-indexed cash flow contracts cushions purchasing power.',
      'Selective FX hedging and hard-currency diversification prevent single-currency devaluation shocks.'
    ],
    metricsSummary: [
      { labelAr: 'الهدف الأساسي', labelEn: 'Core Mandate', value: 'حفظ القيمة الحقيقية' },
      { labelAr: 'أداة ضبط الفائدة', labelEn: 'Rate Sensitivity Control', value: 'Duration Laddering' },
      { labelAr: 'مؤشر القياس', labelEn: 'Performance Yardstick', value: 'Real Net Return' }
    ],
    sections: [
      {
        headingAr: '1. فهم مخاطر التآكل الحقيقي لرأس المال',
        headingEn: '1. Quantifying Real Purchasing Power Erosion',
        paragraphsAr: [
          'ينظر كثير من المستثمرين إلى العائد الاسمي السنوي دون احتساب أثر التضخم التراكمي أو انخفاض القوة الشرائية للعملة؛ فمحفظة تحقق عائداً اسمياً 6% في بيئة تضخم 7% تسجل خسارة حقيقية مركبة سنة بعد أخرى.',
          'تبدأ منهجية التحوط لدينا بقياس فجوة التعرض لكل شريحة في المحفظة عبر اختبارات سيناريو لثلاثة متغيرات كلية: تحرك منحنى العائد بمقدار +200 نقطة أساس، موجة تضخم ممتدة، وتقلب أسعار الصرف الإقليمية مقابل الدولار الأمريكي.'
        ],
        paragraphsEn: [
          'Evaluating portfolios strictly on nominal returns obscures real wealth erosion: a 6% nominal yield amid 7% inflation delivers negative real compounding.',
          'Our risk protocol begins with tri-factor stress modeling across +200 bps interest rate shifts, persistent inflation scenarios, and cross-border FX translation movements.'
        ]
      },
      {
        headingAr: '2. هندسة أدوات الدخل الثابت والمتغير (Duration & Floating Credit)',
        headingEn: '2. Fixed vs. Floating Rate Positioning & Yield Laddering',
        paragraphsAr: [
          'عند ارتفاع مخاطر تشديد السياسة النقدية، يؤدي الاحتفاظ بسندات طويلة الأجل ذات عائد ثابت إلى هبوط قيمتها السوقية. في المقابل، يوفر التخصيص المتدرج للآجال (Laddered Maturity) مع دمج أدوات الائتمان الخاص ذات العائد المتغير حماية مزدوجة: ارتفاع العائد تلقائياً مع ارتفاع المؤشرات المرجعية، وتوفر سيولة دورية قابلة لإعادة التوظيف بأسعار أعلى.'
        ],
        paragraphsEn: [
          'Long-duration fixed coupons suffer sharp price drawdowns during rate hikes. Combining staggered maturity ladders with floating-rate private credit enables yields to reset upward with benchmark rates while supplying recurring reinvestment liquidity.'
        ]
      },
      {
        headingAr: '3. موازنة سلة العملات والتحوط التشغيلي',
        headingEn: '3. Multi-Currency Equilibrium & Natural Operational Hedges',
        paragraphsAr: [
          'لا تقتصر الحماية من مخاطر العملة على المشتقات المالية فحسب، بل تشمل أيضاً التحوط الطبيعي (Natural Hedging) عبر الاستثمار في قطاعات وشركات تولد إيراداتها أو جزءاً رئيسياً منها بعملات صعبة مستقرة مع تكاليف تشغيلية محلية، مما يحمي هوامش الربحية عند تغير أسعار الصرف.'
        ],
        paragraphsEn: [
          'Effective currency resilience blends selective hedging contracts with natural operational hedges—backing enterprises whose revenues tie to stable hard-currency benchmarks while operating costs remain locally anchored.'
        ]
      }
    ]
  },
  {
    slug: 'certified-feasibility-studies-guide',
    category: 'valuation',
    categoryLabelAr: 'التقييم ودراسات الجدوى',
    categoryLabelEn: 'Feasibility Studies',
    titleAr: 'معايير إعداد دراسات الجدوى المالية المعتمدة للمشاريع الكبرى وطلبات التمويل',
    titleEn: 'Institutional Feasibility Study Standards for Major Projects & Credit Committees',
    excerptAr:
      'العناصر الأساسية التي تطلبها البنوك والمستثمرون المؤسسيون لاعتماد دراسة الجدوى: تحليل الفجوة السوقية، النفقات الرأسمالية CAPEX، صافي القيمة الحالية NPV، واختبارات التعادل.',
    excerptEn:
      'Essential elements demanded by bank credit committees and private investors: market gap sizing, CAPEX phasing, NPV/IRR benchmarks, break-even ratios, and sensitivity testing.',
    authorAr: 'لجنة التقييم المالي ودراسات الجدوى — مجموعة العقاد',
    authorEn: 'Valuation & Feasibility Committee — El Akkad Group',
    publishedAt: '2026-10-19',
    updatedAt: '2026-11-12',
    readTimeMinutes: 7,
    image: heroTowerImg,
    pullQuoteAr:
      'دراسة الجدوى المعتمدة ليست وثيقة تبريرية للحصول على قرض، بل اختبار قاسٍ لصلاحية المشروع اقتصادياً تحت أسوأ ظروف السوق.',
    pullQuoteEn:
      'A credible feasibility study is never a promotional brochure; it is an objective stress test verifying economic viability under adverse market conditions.',
    keyTakeawaysAr: [
      'الموازنة الدقيقة بين النفقات الرأسمالية التأسيسية (CAPEX) واحتياطي رأس المال العامل لأول 12 شهر تشغيل.',
      'استخدام صافي القيمة الحالية (NPV) ومؤشر الربحية (PI) إلى جانب معدل العائد الداخلي (IRR) لتجنب مغالطات إعادة الاستثمار.',
      'تحديد نقطة التعادل النقدي ونقطة التعادل المحاسبي لتوضيح هامش الأمان التشغيلي.',
      'تقديم 3 سيناريوهات متكاملة: الأساسي، المتفائل، والمتحفظ (Downside Case).'
    ],
    keyTakeawaysEn: [
      'Pair initial CAPEX phasing with a realistic 12-month working capital buffer for initial ramp-up.',
      'Evaluate Net Present Value (NPV) and Profitability Index (PI) alongside IRR to avoid reinvestment assumptions bias.',
      'Pinpoint cash break-even thresholds to quantify minimum required capacity utilization.',
      'Present structured Base, Upside, and Downside credit stress scenarios.'
    ],
    metricsSummary: [
      { labelAr: 'المؤشرات الحاكمة', labelEn: 'Decision Metrics', value: 'NPV · IRR · DSCR' },
      { labelAr: 'هامش الطوارئ الرأسمالي', labelEn: 'CAPEX Contingency', value: '10% – 15%' },
      { labelAr: 'فحص الصمود', labelEn: 'Stress Scenarios', value: '3 سيناريوهات' }
    ],
    sections: [
      {
        headingAr: '1. البنية الثلاثية لدراسة الجدوى البنكية والمؤسسية',
        headingEn: '1. The Tri-Pillar Structure of Bankable Feasibility Studies',
        paragraphsAr: [
          'ترفض اللجان الائتمانية في المصارف وشركات الاستثمار الدراسات التي تقتصر على جداول افتراضية متفائلة دون ربطها ببيانات العرض والطلب والأسعار الفعلية في السوق. تتطلب الدراسة القابلة للتمويل (Bankable Study) تكاملاً عضوياً بين ثلاثة محاور: الدراسة السوقية الكمية، الدراسة الفنية والإنشائية والتشغيلية، والنموذج المالي الديناميكي.'
        ],
        paragraphsEn: [
          'Credit committees and institutional LPs routinely reject standalone spreadsheets divorced from market supply-demand realities. A bankable feasibility study integrates three pillars: quantitative market sizing, technical/operational costing, and a dynamic three-statement financial model.'
        ]
      },
      {
        headingAr: '2. مؤشرات القرار الاستثماري: NPV و IRR وفترة الاسترداد المخصومة',
        headingEn: '2. Core Investment Yardsticks: NPV, IRR & Discounted Payback',
        paragraphsAr: [
          'يمثل صافي القيمة الحالية (NPV) المعيار الأكثر موضوعية لقياس القيمة المضافة الصافية بعد تغطية تكلفة رأس المال بالكامل؛ فإذا كان موجباً عند معدل خصم يعكس مخاطر القطاع، يضيف المشروع ثروة اقتصادية حقيقية. ويكتمل التحليل بحساب فترة الاسترداد المخصومة (Discounted Payback) ومعدل تغطية خدمة الدين (DSCR) الذي تشترط الجهات الممولة بقاءه فوق 1.30x في كافة سنوات السداد.'
        ],
        paragraphsEn: [
          'Net Present Value (NPV) directly measures net economic wealth created above the project cost of capital. Pairing NPV with Discounted Payback Period and minimum DSCR thresholds (>1.30x) establishes a transparent threshold for investment approval.'
        ]
      }
    ]
  },
  {
    slug: 'wacc-capital-structure-optimization',
    category: 'sukuk',
    categoryLabelAr: 'هيكلة الصكوك والائتمان',
    categoryLabelEn: 'Capital Structure',
    titleAr: 'تحسين هيكل رأس المال وخفض المتوسط المرجح للتكلفة (WACC) في الشركات النامية',
    titleEn: 'Optimizing Capital Structure & Reducing WACC for High-Growth Enterprises',
    excerptAr:
      'كيف توازن الشركات بين التمويل بالملكية وأدوات الدين والتمويل المهيكل (Mezzanine) لتعظيم القيمة للمساهمين دون تعريض الشركة لمخاطر التعثر؟',
    excerptEn:
      'Balancing equity dilution, senior debt, and mezzanine credit tranches to elevate shareholder ROE while preserving balance sheet safety.',
    authorAr: 'وحدة أبحاث أسواق الدين — مجموعة العقاد',
    authorEn: 'Debt Capital Research Desk — El Akkad Group',
    publishedAt: '2026-10-08',
    updatedAt: '2026-11-05',
    readTimeMinutes: 7,
    image: financialAnalyticsImg,
    pullQuoteAr:
      'الاعتماد الكلي على حقوق الملكية باهظ التكلفة، والإفراط في الديون قاتل للسيولة؛ الفن المالي يكمن في نقطة التوازن المثلى بينهما.',
    pullQuoteEn:
      'Pure equity financing is expensive and dilutive, while excessive leverage erodes solvency; sound corporate finance discovers the optimal inflection point.',
    keyTakeawaysAr: [
      'التمويل بحقوق الملكية فقط يحمل تكلفة فرصة بديلة مرتفعة مقارنة بتكلفة الدين المعتدل.',
      'التمويل المهيكل (Mezzanine) يسد الفجوة التمويلية دون تخفيف ملكية المؤسسات القائمة بشكل حاد.',
      'إعادة جدولة الديون قصيرة الأجل إلى أدوات متوسطة وطويلة الأجل تحسن تدفق السيولة الحرة فوراً.'
    ],
    keyTakeawaysEn: [
      'All-equity balance sheets sacrifice substantial cost efficiency relative to moderate senior leverage.',
      'Mezzanine financing bridges growth capital gaps while minimizing immediate equity dilution.',
      'Refinancing mismatched short-term debt into medium-term facilities stabilizes free operating cash flow.'
    ],
    metricsSummary: [
      { labelAr: 'معيار الرافعة الآمن', labelEn: 'Prudent Leverage Range', value: '2.0x – 3.2x EBITDA' },
      { labelAr: 'تغطية الفوائد الآمنة', labelEn: 'Interest Coverage Floor', value: '≥ 3.5x EBIT' },
      { labelAr: 'الهدف الاستراتيجي', labelEn: 'Strategic Objective', value: 'تعظيم العائد على الملكية' }
    ],
    sections: [
      {
        headingAr: '1. مفارقة تكلفة التمويل وتأثيرها على تقييم الشركة',
        headingEn: '1. The Cost of Capital Paradox and Valuation Impact',
        paragraphsAr: [
          'يؤدي خفض المتوسط المرجح لتكلفة رأس المال (WACC) بمقدار 150 نقطة أساس فقط إلى رفع القيمة العادلة للشركة بنسبة تتراوح بين 12% و18% عند تقييمها بنموذج التدفقات المخصومة. وتتحقق هذه الكفاءة عندما تستبدل الشركة خطوط الائتمان المكلفة أو رأس المال الخامل بهيكل تمويلي متدرج الأسبقية يتناسب مع استقرار تدفقاتها.'
        ],
        paragraphsEn: [
          'Reducing WACC by just 150 basis points can elevate enterprise valuation by 12–18% in DCF models. Companies achieve this by replacing expensive short-term overdrafts with tiered credit facilities matched to asset durability.'
        ]
      },
      {
        headingAr: '2. التمويل الهجين (Mezzanine) ومتى يصبح الخيار الأفضل؟',
        headingEn: '2. When Hybrid & Mezzanine Tranches Outperform Pure Equity',
        paragraphsAr: [
          'في مراحل التوسع السريع أو تمويل صفقات الاستحواذ، قد يتردد الملاك في التنازل عن حصص ملكية بأسعار منخفضة قبل نضوج الأرباح. هنا يتيح التمويل المهيكل أو الصكوك القابلة للتحويل الحصول على السيولة اللازمة مع الحفاظ على سيطرة الملاك ورفع العائد على حقوق المساهمين (ROE).'
        ],
        paragraphsEn: [
          'During rapid scale-up phases or acquisition roll-ups, issuing pure equity often dilutes founders prematurely before EBITDA synergies materialize. Mezzanine debt or convertible instruments supply growth liquidity while preserving ownership upside.'
        ]
      }
    ]
  },
  {
    slug: 'family-office-wealth-governance',
    category: 'hedging',
    categoryLabelAr: 'التحوط وتخصيص الأصول',
    categoryLabelEn: 'Wealth Governance',
    titleAr: 'حوكمة الثروات العائلية وصياغة سياسة الاستثمار المؤسسي (IPS) عبر الأجيال',
    titleEn: 'Family Wealth Governance & Writing an Institutional Investment Policy Statement (IPS)',
    excerptAr:
      'كيف تنتقل المكاتب العائلية من القرارات الاستثمارية الفردية إلى منظومة حوكمة مؤسسية تحدد سقوف المخاطر، توزيعات السيولة، وآليات المراجعة الدورية؟',
    excerptEn:
      'Transitioning family capital from ad-hoc decisions to institutionalized governance through formal Investment Policy Statements, risk budgets, and liquidity tiers.',
    authorAr: 'وحدة الحوكمة والتحوط المالي — مجموعة العقاد',
    authorEn: 'Risk Governance & Hedging Desk — El Akkad Group',
    publishedAt: '2026-09-29',
    updatedAt: '2026-10-30',
    readTimeMinutes: 8,
    image: boardroomImg,
    pullQuoteAr:
      'الثروات التي تصمد عبر الأجيال ليست الأكثر جرأة في المضاربة، بل الأكثر التزاماً بقواعد توزيع الأصول المكتوبة في سياسة الاستثمار.',
    pullQuoteEn:
      'Enduring multi-generational wealth is rarely built on speculative bets; it is preserved through written allocation discipline enforced across market cycles.',
    keyTakeawaysAr: [
      'وثيقة سياسة الاستثمار (IPS) تضع حدوداً رقمية واضحة للتركز القطاعي والجغرافي.',
      'تقسيم الثروة إلى 3 طبقات: طبقة الأمان والسيولة، طبقة الدخل الثابت المتنامي، وطبقة النمو طويل الأجل.',
      'تضارب المصالح يُمنع بفصل الحسابات التشغيلية للشركات العائلية عن محفظة الاستثمار المستقلة.',
      'المراجعة ربع السنوية لمؤشرات الأداء مقارنة بالمعايير المرجعية (Benchmarks) تضمن المساءلة المستمرة.'
    ],
    keyTakeawaysEn: [
      'A written Investment Policy Statement (IPS) establishes explicit concentration caps across sectors and geographies.',
      'Segment capital into three functional buckets: Liquidity Buffer, Income Engine, and Long-Term Growth Core.',
      'Separate operating family businesses cleanly from liquid financial reserves to prevent cross-contamination of risk.',
      'Quarterly benchmark attribution keeps external advisors aligned with real capital preservation goals.'
    ],
    metricsSummary: [
      { labelAr: 'الوثيقة المرجعية', labelEn: 'Governing Charter', value: 'IPS Charter' },
      { labelAr: 'سقف التركز الفردي', labelEn: 'Single-Position Cap', value: '≤ 10% – 15%' },
      { labelAr: 'دورية التقييم', labelEn: 'Audit Cadence', value: 'ربع سنوية' }
    ],
    sections: [
      {
        headingAr: '1. لماذا تتطلب المكاتب العائلية ميثاقاً استثمارياً مكتوباً؟',
        headingEn: '1. Why Multi-Generational Capital Requires a Formal IPS',
        paragraphsAr: [
          'تواجه الثروات العائلية تحدياً متكرراً يتمثل في التداخل بين الأصول التشغيلية والمحافظ الاستثمارية السائلة، فضلاً عن اختلاف شهية المخاطر بين الأجيال. تحسم وثيقة سياسة الاستثمار (IPS) هذا الجدل بوضع معايير كمية مسبقة لأهداف العائد السنوي، والحد الأقصى للتراجع المسموح به (Max Drawdown)، وشروط الدخول في استثمارات غير سائلة.'
        ],
        paragraphsEn: [
          'Family enterprises often experience blurred boundaries between core operating assets and liquid reserves, compounded by differing risk tolerances across generations. An institutional IPS pre-commits capital to clear return targets, maximum drawdown limits, and illiquidity ceilings.'
        ]
      },
      {
        headingAr: '2. نموذج الطبقات الثلاث لتخصيص الأصول',
        headingEn: '2. The Three-Bucket Allocation Framework',
        paragraphsAr: [
          'لتحقيق التوازن بين الحاجة للتوزيعات الجارية والرغبة في مضاعفة الثروة، يُوزع رأس المال وفق ثلاث محافظ متكاملة: محفظة السيولة والأمان لتغطية الالتزامات لمدة 24 شهراً، ومحفظة الدخل الدوري عبر الصكوك والائتمان الخاص، ومحفظة النمو الرأسمالي في الملكية الخاصة والأسهم العالمية.'
        ],
        paragraphsEn: [
          'Balancing immediate liquidity needs against long-horizon compounding requires structuring wealth across three coordinated tiers: a 24-month Liquidity Reserve, a yielding Fixed Income/Sukuk Core, and a Growth Bucket targeting private equity and global compounders.'
        ]
      }
    ]
  },
  {
    slug: 'private-credit-risk-assessment',
    category: 'ma',
    categoryLabelAr: 'الائتمان وتحليل المخاطر',
    categoryLabelEn: 'Credit & Risk Analysis',
    titleAr: 'منهجية قراءة الملاءة المالية وتقييم مخاطر الائتمان الخاص للشركات',
    titleEn: 'Corporate Solvency Diagnostics & Private Credit Risk Underwriting',
    excerptAr:
      'الأدوات الكمية التي يعتمدها المحللون الماليون قبل منح التمويل أو الاستحواذ: تحليل Altman Z-Score، دورة التحول النقدي، والتدفقات التشغيلية الحقيقية.',
    excerptEn:
      'Quantitative credit underwriting frameworks used before deploying private credit: Altman Z-Score modeling, cash conversion cycles, and operating cashflow durability.',
    authorAr: 'فريق التحليل الائتماني — مجموعة العقاد',
    authorEn: 'Credit Risk Analysis Team — El Akkad Group',
    publishedAt: '2026-09-15',
    updatedAt: '2026-10-14',
    readTimeMinutes: 7,
    image: financialAnalyticsImg,
    pullQuoteAr:
      'الأرباح الدفترية قد تخفي أزمة سيولة وشيكة؛ التدفق النقدي التشغيلي ودورة التحول النقدي هما المؤشران اللذان لا يكذبان.',
    pullQuoteEn:
      'Accounting profits can mask imminent liquidity strain; operating cash conversion and receivable velocity rarely deceive disciplined underwriters.',
    keyTakeawaysAr: [
      'مقارنة صافي الربح بالتدفق النقدي من الأنشطة التشغيلية (OCF / Net Income) تكشف جودة التحصيل الفعلي.',
      'مؤشر Altman Z-Score يوفّر إنذاراً مبكراً لاحتمالات التعثر المالي خلال 24 شهراً قادمة.',
      'فحص تركز العملاء يجنّب الممول مخاطر توقف السداد إذا استحوذ عميل واحد على أكثر من 30% من المبيعات.'
    ],
    keyTakeawaysEn: [
      'Tracking Operating Cash Flow to Net Income exposes working capital deterioration early.',
      'Altman Z-Score screening highlights structural balance sheet distress 12–24 months ahead.',
      'Customer concentration audits flag excessive revenue reliance above 25–30% on any single counterparty.'
    ],
    metricsSummary: [
      { labelAr: 'نسبة التحول النقدي الصحية', labelEn: 'Healthy OCF / Net Income', value: '≥ 85%' },
      { labelAr: 'حد أمان Z-Score', labelEn: 'Safe Z-Score Threshold', value: '> 2.99' },
      { labelAr: 'سقف تركز العميل الواحد', labelEn: 'Single Buyer Cap', value: '< 25%' }
    ],
    sections: [
      {
        headingAr: '1. تشخيص الفجوة بين الربحية والسيولة الفعلية',
        headingEn: '1. Diagnosing Profit vs. Cash Conversion Divergence',
        paragraphsAr: [
          'تتعرض بعض الشركات سريعة النمو لما يُعرف بأزمة السيولة المصاحبة للتوسع (Overtrading)؛ حيث تسجل المبيعات ارتفاعاً لافتاً بينما تتكدس الذمم المدينة لفترات تتجاوز 120 يوماً. يفحص محللو الائتمان اتجاه دورة التحول النقدي (CCC) عبر 8 أرباع مالية متتالية لضمان سلامة السيولة.'
        ],
        paragraphsEn: [
          'Fast-growing enterprises frequently encounter overtrading traps where rising revenues coincide with stretching receivables beyond 120 days. Credit teams trace Cash Conversion Cycle velocity across 8 consecutive quarters before committing capital.'
        ]
      },
      {
        headingAr: '2. اختبارات التعهدات المالية الوقائية (Financial Covenants)',
        headingEn: '2. Designing Preventive Credit Covenants',
        paragraphsAr: [
          'لا يكتفي التمويل المهني بتقييم الماضي، بل يضع حواجز إنذار مبكر (Maintenance Covenants) تُلزم المقترض بالحفاظ على حد أدنى لتغطية الفوائد وسقف محدد لنسبة الديون، مما يمنح الجهة الاستشارية أو الممولة حق التدخل الوقائي وإعادة الجدولة قبل الوصول إلى مرحلة التعثر.'
        ],
        paragraphsEn: [
          'Prudent credit underwriting embeds quarterly maintenance covenants monitoring Leverage and Interest Coverage triggers, allowing proactive restructuring well before default thresholds are breached.'
        ]
      }
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    categoryAr: 'نطاق الخدمات والاستشارات',
    categoryEn: 'Advisory Scope',
    questionAr: 'ما طبيعة الخدمات التي تقدمها مجموعة العقاد للاستشارات والاستثمارات المالية؟',
    questionEn: 'What specific financial advisory services does El Akkad Group provide?',
    answerAr:
      'تتخصص مجموعة العقاد في تقديم الاستشارات المالية المستقلة، إعداد دراسات الجدوى المعتمدة والتقييم المؤسسي وفق معايير IVSC، استشارات صفقات الاندماج والاستحواذ (M&A)، هيكلة إصدارات الصكوك وأدوات الدين الخاص، وتصميم نماذج تخصيص الأصول والتحوط للمكاتب العائلية والشركات والمستثمرين المؤهلين.',
    answerEn:
      'El Akkad Group provides independent financial advisory, IVSC-compliant enterprise valuations and feasibility studies, M&A buy-side and sell-side structuring, corporate Sukuk and private credit structuring, and custom multi-asset allocation modeling for family offices and institutions.'
  },
  {
    id: 'faq-2',
    categoryAr: 'الامتثال التنظيمي والرقابي',
    categoryEn: 'Regulatory Compliance',
    questionAr: 'هل المحتوى والأدوات المنشورة على الموقع تشكل توصية استثمارية ملزمة أو طرحاً عاماً؟',
    questionEn: 'Do the articles and calculators on the portal constitute binding investment advice or a public offering?',
    answerAr:
      'كلا؛ جميع المقالات البحثية والحاسبات المالية والتقديرات المنشورة على الموقع تهدف حصراً إلى التثقيف المالي والنمذجة الاسترشادية الأولية. لا يتم تنفيذ أي هيكل استثماري أو استشاري رسمي إلا عبر اتفاقيات استشارة تعاقدية خاصة، وبعد استكمال إجراءات التحقق المالي (KYC) وتقييم الملاءمة مع العميل.',
    answerEn:
      'No. All research articles, educational guides, and interactive financial calculators on el-akkad.org are provided strictly for informational analysis and preliminary modeling. Formal advisory mandates are initiated only via bilateral agreements following standard suitability and KYC onboarding.'
  },
  {
    id: 'faq-3',
    categoryAr: 'دراسات الجدوى والتقييم',
    categoryEn: 'Feasibility & Valuation',
    questionAr: 'ما المدة المطلوبة لإعداد دراسة جدوى مالية أو تقييم شركة بنموذج DCF؟',
    questionEn: 'How long does a certified feasibility study or DCF enterprise valuation typically take?',
    answerAr:
      'تستغرق دراسات التقييم المالي للمنشآت القائمة عادة من 3 إلى 5 أسابيع عمل بناءً على اكتمال القوائم المالية التاريخية ودفاتر الأستاذ، بينما تستغرق دراسات الجدوى الشاملة للمشاريع الرأسمالية الكبرى من 4 إلى 7 أسابيع شاملة التحليل السوقي واختبارات الضغط المالي.',
    answerEn: [
      'A standalone DCF and comparable multiples enterprise valuation typically takes 3 to 5 weeks depending on ledger readiness, while comprehensive bankable feasibility studies for major capital projects require 4 to 7 weeks including market sizing and stress testing.'
    ].join('')
  },
  {
    id: 'faq-4',
    categoryAr: 'هيكلة الصكوك والتمويل',
    categoryEn: 'Sukuk & Debt Markets',
    questionAr: 'متى يكون إصدار الصكوك خياراً أفضل من التمويل المصرفي التقليدي للشركات؟',
    questionEn: 'When is corporate Sukuk structuring preferable to traditional commercial bank loans?',
    answerAr:
      'تصبح الصكوك خياراً متفوقاً عندما تحتاج الشركة إلى آجال تمويلية متوسطة أو طويلة الأجل (3–7 سنوات) متوافقة مع الشريعة، أو عندما تسعى لتنويع قاعدة الممولين وتخفيض كلفة رأس المال المرجحة (WACC) بدلاً من الاعتماد الحصري على التسهيلات البنكية قصيرة الأجل.',
    answerEn:
      'Sukuk become advantageous when a corporation seeks medium-to-long tenors (3–7 years) under Sharia compliance, aims to diversify beyond commercial bank balance sheets, and intends to compress its weighted average cost of capital through institutional debt markets.'
  },
  {
    id: 'faq-5',
    categoryAr: 'السرية وحماية البيانات',
    categoryEn: 'Confidentiality & NDA',
    questionAr: 'كيف تحمي مجموعة العقاد سرية البيانات المالية وطلبات الاستشارة؟',
    questionEn: 'How does El Akkad Group safeguard sensitive financial data and consultation inquiries?',
    answerAr:
      'تخضع كافة المراسلات والملفات المالية المرسلة عبر الموقع أو البريد الرسمي (mohamed.karam@el-akkad.org) لاتفاقيات عدم الإفصاح الصارمة (NDA)، ولا يتم مشاركة أي بيانات مالية أو معلومات اتصال مع أي طرف ثالث غير مصرح له.',
    answerEn:
      'All inquiries and financial disclosures submitted through our encrypted portal or via mohamed.karam@el-akkad.org are governed by strict Non-Disclosure Agreements (NDA) and are never shared with unauthorized third parties.'
  },
  {
    id: 'faq-6',
    categoryAr: 'التخطيط للمكاتب العائلية',
    categoryEn: 'Family Offices',
    questionAr: 'كيف تساعد الحاسبات المالية على الموقع في التخطيط المبدئي؟',
    questionEn: 'How can investors use the financial calculators on el-akkad.org effectively?',
    answerAr:
      'يوفر الموقع أداتين تفاعليتين: حاسبة المحفظة والعائد التراكمي لمحاكاة أثر الأفق الزمني واستراتيجية توزيع الأصول، وحاسبة جدوى المشروع (NPV & WACC) لاختبار صافي القيمة الحالية وفترة الاسترداد قبل التقدم بطلب استشارة تفصيلية.',
    answerEn:
      'The portal provides two interactive tools: a Portfolio Yield Modeler to simulate asset allocation and compounding horizons, and a Project Feasibility NPV/WACC Estimator to test net present value and discounted payback prior to scheduling a formal review.'
  },
  {
    id: 'faq-7',
    categoryAr: 'الصفقات والاستحواذ',
    categoryEn: 'M&A Transactions',
    questionAr: 'ما أهمية الفحص النافي للجهالة (Due Diligence) قبل توقيع عقود الاستحواذ؟',
    questionEn: 'Why is pre-signing Financial Due Diligence critical in M&A transactions?',
    answerAr:
      'يكشف الفحص المالي النافي للجهالة جودة الأرباح التشغيلية الفعلية (QoE)، الديون والالتزامات خارج الميزانية، والفروقات في رأس المال العامل الطبيعي، مما يتيح للمشتري تعديل سعر الصفقة أو إدراج ضمانات تعاقدية تحمي استثماره بعد الإغلاق.',
    answerEn:
      'Pre-signing diligence validates Quality of Earnings (QoE), uncovers off-balance-sheet liabilities, and establishes normalized working capital benchmarks—allowing buyers to adjust pricing or negotiate protective escrow covenants before closing.'
  },
  {
    id: 'faq-8',
    categoryAr: 'الخصوصية والإعلانات الرقمية',
    categoryEn: 'Privacy & Cookies',
    questionAr: 'هل يستخدم الموقع ملفات تعريف الارتباط أو خدمات إعلانية تابعة لجهات خارجية؟',
    questionEn: 'Does el-akkad.org use cookies or third-party advertising services?',
    answerAr:
      'يستخدم الموقع ملفات تعريف ارتباط أساسية لتحسين تجربة التصفح وتفضيلات اللغة، وقد يستخدم ملفات تعريف ارتباط تحليلية وإعلانية متوافقة مع سياسات Google AdSense لعرض محتوى وإعلانات ملائمة لاهتمامات الزائر، مع إمكانية تعطيل الإعلانات المخصصة في أي وقت كما هو موضح في صفحة سياسة الخصوصية.',
    answerEn:
      'Yes, our site uses essential cookies for language preference and navigation stability, and may utilize analytics and Google AdSense advertising cookies to serve relevant content and ads. Visitors may opt out of personalized advertising at any time as detailed in our Privacy Policy.'
  }
];

export const GLOSSARY_DATA: GlossaryItem[] = [
  {
    id: 'wacc',
    termAr: 'المتوسط المرجح لتكلفة رأس المال',
    termEn: 'Weighted Average Cost of Capital',
    acronym: 'WACC',
    categoryAr: 'التقييم والتمويل',
    categoryEn: 'Valuation & Finance',
    definitionAr:
      'يمثل الحد الأدنى لمعدل العائد الذي يجب على الشركة تحقيقه على أصولها القائمة لإرضاء مقدمي رأس المال من دائنين ومساهمين، ويُستخدم كمعدل خصم أساسي في نماذج التدفقات النقدية المخصومة (DCF).',
    definitionEn:
      'The blended rate of return a company must earn on its asset base to satisfy both debt holders and equity investors, serving as the primary discount rate in DCF valuations.',
    formulaOrBenchmark: 'WACC = (E/V × Re) + (D/V × Rd × (1 − Tc))'
  },
  {
    id: 'irr',
    termAr: 'معدل العائد الداخلي',
    termEn: 'Internal Rate of Return',
    acronym: 'IRR',
    categoryAr: 'التقييم والتمويل',
    categoryEn: 'Valuation & Finance',
    definitionAr:
      'معدل الخصم السنوي المركب الذي يجعل صافي القيمة الحالية (NPV) لكافة التدفقات النقدية للمشروع مساوياً للصفر. يُستخدم للمقارنة الموضوعية بين الفرص الاستثمارية المختلفة.',
    definitionEn:
      'The annualized compound discount rate at which the Net Present Value (NPV) of all cash flows equals zero, used to benchmark investment efficiency.',
    formulaOrBenchmark: 'Σ [ CFt / (1 + IRR)^t ] − Initial Investment = 0'
  },
  {
    id: 'npv',
    termAr: 'صافي القيمة الحالية',
    termEn: 'Net Present Value',
    acronym: 'NPV',
    categoryAr: 'دراسات الجدوى',
    categoryEn: 'Feasibility Analysis',
    definitionAr:
      'الفرق بين القيمة الحالية للتدفقات النقدية الداخلة والتكلفة الاستثمارية الأولية مخصوماً بتكلفة رأس المال. القيمة الموجبة تعني أن المشروع يضيف ثروة صافية تفوق تكلفة التمويل.',
    definitionEn:
      'The difference between the present value of cash inflows and initial capital outlays discounted at WACC. A positive NPV confirms net economic value creation.',
    formulaOrBenchmark: 'Decision Rule: Accept when NPV > 0'
  },
  {
    id: 'dscr',
    termAr: 'نسبة تغطية خدمة الدين',
    termEn: 'Debt Service Coverage Ratio',
    acronym: 'DSCR',
    categoryAr: 'الائتمان والصكوك',
    categoryEn: 'Credit & Sukuk',
    definitionAr:
      'مؤشر ائتماني يقيس قدرة التدفقات النقدية التشغيلية المتاحة على سداد أصل الدين والفوائد أو التوزيعات المستحقة خلال السنة المالية.',
    definitionEn:
      'A core credit metric measuring whether net operating cash flows cover scheduled annual debt principal and coupon obligations.',
    formulaOrBenchmark: 'Institutional Floor: DSCR ≥ 1.30x – 1.35x'
  },
  {
    id: 'ebitda',
    termAr: 'الأرباح قبل الفوائد والضرائب والإهلاك والاستهلاك',
    termEn: 'Earnings Before Interest, Taxes, Depreciation & Amortization',
    acronym: 'EBITDA',
    categoryAr: 'التقييم والمحاسبة',
    categoryEn: 'Valuation & Accounting',
    definitionAr:
      'مقياس تقريبي للتدفق التشغيلي النقي للشركة بعيداً عن سياسات التمويل والضرائب والإهلاك الدفتري، ويُعتمد كمضاعف رئيسي لتسعير صفقات الاندماج والاستحواذ.',
    definitionEn:
      'A standardized proxy for core operating cash generation independent of capital structure, tax jurisdiction, and non-cash depreciation.',
    formulaOrBenchmark: 'EV / EBITDA Multiple'
  },
  {
    id: 'spv',
    termAr: 'الشركة ذات الغرض الخاص',
    termEn: 'Special Purpose Vehicle',
    acronym: 'SPV',
    categoryAr: 'هيكلة الصكوك',
    categoryEn: 'Sukuk Structuring',
    definitionAr:
      'كيان قانوني مستقل محمي من الإفلاس (Bankruptcy-Remote) يُؤسس حصراً لحيازة أصول إصدار الصكوك أو تمويل مشروع محدد، مما يفصل مخاطر الأصول الضامنة عن بقية التزامات الشركة الأم.',
    definitionEn:
      'A legally isolated, bankruptcy-remote entity created to ring-fence collateral assets and govern cash waterfalls for Sukuk or project finance structures.',
    formulaOrBenchmark: 'Asset Isolation & Ring-Fencing Standard'
  },
  {
    id: 'qoe',
    termAr: 'تقرير جودة الأرباح',
    termEn: 'Quality of Earnings Report',
    acronym: 'QoE',
    categoryAr: 'الاندماج والاستحواذ',
    categoryEn: 'M&A Due Diligence',
    definitionAr:
      'تحليل مالي معمق يسبق إتمام صفقات الاستحواذ لعزل الإيرادات الاستثنائية غير المتكررة والمصروفات المؤجلة، بهدف الوصول إلى الربحية التشغيلية الحقيقية القابلة للاستدامة.',
    definitionEn:
      'A granular pre-closing audit isolating recurring operational cash earnings from one-off accounting windfalls or non-recurring adjustments.',
    formulaOrBenchmark: 'Reported EBITDA → Normalized Adjusted EBITDA'
  },
  {
    id: 'nwc-peg',
    termAr: 'خط الأساس لرأس المال العامل الصافي',
    termEn: 'Normalized Net Working Capital Peg',
    acronym: 'NWC Peg',
    categoryAr: 'الاندماج والاستحواذ',
    categoryEn: 'M&A Transactions',
    definitionAr:
      'متفق تعاقدي يحدد مستوى رأس المال العامل الطبيعي الواجب تسليمه عند إغلاق صفقة الاستحواذ لمنع استنزاف السيولة أو تأخير سداد الموردين قبل انتقال الملكية.',
    definitionEn:
      'A contractual closing target ensuring normal operating inventory, receivables, and payables remain inside an acquired business at closing.',
    formulaOrBenchmark: 'Dollar-for-Dollar Closing Price Adjustment'
  },
  {
    id: 'ivsc',
    termAr: 'مجلس معايير التقييم الدولية',
    termEn: 'International Valuation Standards Council',
    acronym: 'IVSC',
    categoryAr: 'التقييم المؤسسي',
    categoryEn: 'Enterprise Valuation',
    definitionAr:
      'المرجعية الدولية المستقلة التي تضع الأطر والمعايير المهنية لتقييم الشركات والأصول والملكية الفكرية بأسس موضوعية معترف بها لدى المصارف والهيئات الرقابية.',
    definitionEn:
      'The global standard-setter establishing transparent methodologies for valuing enterprises, intangible assets, and financial liabilities.',
    formulaOrBenchmark: 'Income (DCF) · Market · Cost Approaches'
  },
  {
    id: 'aaoifi',
    termAr: 'هيئة المحاسبة والمراجعة للمؤسسات المالية الإسلامية',
    termEn: 'Accounting and Auditing Organization for Islamic Financial Institutions',
    acronym: 'AAOIFI',
    categoryAr: 'التمويل الإسلامي',
    categoryEn: 'Islamic Finance',
    definitionAr:
      'الجهة المعيارية العالمية الصادرة عنها المعايير الشرعية والمحاسبية الحاكمة لهيكلة الصكوك، المرابحة، الإجارة، والوكالة بالاستثمار.',
    definitionEn:
      'The premier international standards body governing Sharia compliance and financial reporting for Sukuk, Ijarah, Murabaha, and Wakala contracts.',
    formulaOrBenchmark: 'Sharia Standard No. 17 (Investment Sukuk)'
  },
  {
    id: 'duration-matching',
    termAr: 'مواءمة آجال الاستحقاق',
    termEn: 'Duration Matching / Laddering',
    acronym: 'Duration',
    categoryAr: 'التحوط المالي',
    categoryEn: 'Macro Hedging',
    definitionAr:
      'استراتيجية تحوطية تهدف إلى مطابقة حساسية أصول الدخل الثابت والصكوك مع توقيت الالتزامات المالية للحد من خسائر القيمة السوقية عند ارتفاع أسعار الفائدة.',
    definitionEn:
      'A risk-immunization strategy aligning portfolio bond and Sukuk durations with liability schedules to dampen mark-to-market interest rate shocks.',
    formulaOrBenchmark: 'Portfolio Duration ≈ Target Liability Horizon'
  },
  {
    id: 'altman-z',
    termAr: 'مؤشر ألتمان للملاءة المالية',
    termEn: 'Altman Z-Score Credit Model',
    acronym: 'Z-Score',
    categoryAr: 'تحليل الائتمان',
    categoryEn: 'Credit Underwriting',
    definitionAr:
      'نموذج كمي يجمع بين خمس نسب مالية للسيولة والربحية والرافعة لتقدير احتمالية تعثر الشركة ائتمانياً خلال 24 شهراً قادمة.',
    definitionEn:
      'A multi-factor quantitative solvency model combining five financial ratios to forecast corporate financial distress risk within 24 months.',
    formulaOrBenchmark: 'Z > 2.99 (Safe Zone) · Z < 1.81 (Distress Zone)'
  },
  {
    id: 'mezzanine',
    termAr: 'التمويل الهجين / المهيكل',
    termEn: 'Mezzanine Capital',
    acronym: 'Mezzanine',
    categoryAr: 'هيكل رأس المال',
    categoryEn: 'Capital Structure',
    definitionAr:
      'أداة تمويلية تقع في ترتيب الأسبقية بين الدين الممتاز وحقوق الملكية، وتُستخدم لتمويل التوسع أو الاستحواذات دون تخفيف حاد في حصص الملاك.',
    definitionEn:
      'Subordinated hybrid capital bridging senior bank credit and common equity, enabling buyout or scale-up financing with limited ownership dilution.',
    formulaOrBenchmark: 'Subordinated Return + Equity Kicker'
  },
  {
    id: 'escrow',
    termAr: 'حساب الضمان المحجوز في الصفقات',
    termEn: 'M&A Escrow Holdback Account',
    acronym: 'Escrow',
    categoryAr: 'الاندماج والاستحواذ',
    categoryEn: 'M&A Structuring',
    definitionAr:
      'حساب ائتماني محايد يُحتجز فيه جزء من قيمة صفقة الاستحواذ (عادة 10–15%) لمدة زمنية متفق عليها لضمان تغطية أي مطالبات ضريبية أو تعاقدية غير ظاهرة عند الإغلاق.',
    definitionEn:
      'A neutral third-party account holding 10–15% of transaction proceeds post-closing to backstop seller warranties and contingent liabilities.',
    formulaOrBenchmark: 'Typical Holdback: 10% – 15% for 12–24 Months'
  }
];

