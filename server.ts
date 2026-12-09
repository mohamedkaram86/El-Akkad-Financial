import express from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const TARGET_CONSULTATION_EMAIL = 'mohamed.karam@el-akkad.org';
const SITE_ORIGIN = 'https://el-akkad.org';

interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  noscriptHeading: string;
  noscriptBody: string;
}

const ARTICLE_SEO_META: Record<string, { title: string; description: string; summary: string }> = {
  'sukuk-structuring-guide': {
    title: 'الدليل الشامل لهيكلة الصكوك المؤسسية وأدوات الدين المتوافقة مع الشريعة | مجموعة العقاد',
    description:
      'تحليل فني ومالي متكامل لهياكل الصكوك الاستثمارية (الإجارة والمرابحة والوكالة)، آليات تأسيس الشركات ذات الغرض الخاص SPV، وتسعير العوائد.',
    summary:
      'دراسة متخصصة تشرح الفروق التمويلية بين صكوك الإجارة والمرابحة والوكالة بالاستثمار، تأسيس الكيان المحمي من الإفلاس SPV، معايير تغطية خدمة الدين DSCR ≥ 1.35x، والتوافق مع معايير AAOIFI.',
  },
  'dcf-valuation-ivsc-framework': {
    title: 'منهجية التقييم المالي للمنشآت وفق معايير IVSC ونمذجة DCF | مجموعة العقاد',
    description:
      'شرح تفصيلي لحساب التدفقات النقدية الحرة للشركة FCFF، اشتقاق تكلفة رأس المال WACC، ومعالجة القيمة النهائية وفق معايير التقييم الدولية.',
    summary:
      'دليل عملي لتقييم المنشآت وفق معايير IVSC / IFRS 13 عبر حساب صافي الربح التشغيلي بعد الضريبة NOPAT، تعديل رأس المال العامل الصافي، ومصفوفة حساسية WACC.',
  },
  'ma-due-diligence-playbook': {
    title: 'دليل الفحص المالي والقانوني النافي للجهالة في صفقات الاستحواذ M&A | مجموعة العقاد',
    description:
      'منهجية فحص جودة الأرباح QoE، تحديد خط الأساس لرأس المال العامل NWC Peg، وصياغة ضمانات عقد البيع وحسابات الضمان Escrow.',
    summary:
      'إطار متكامل لحماية رأس المال قبل صفقات الاندماج والاستحواذ عبر مراجعة جودة الأرباح لآخر 36 شهراً، عزل الإيرادات غير المتكررة، وضبط بنود الإقرارات والضمانات.',
  },
  'inflation-fx-hedging-strategies': {
    title: 'استراتيجيات التحوط من التضخم وتقلبات أسعار الفائدة والعملات | مجموعة العقاد',
    description:
      'كيف تصمم المكاتب العائلية والمؤسسات دروعاً وقائية تحافظ على القوة الشرائية لرأس المال وتوازن بين السيولة وأدوات العائد المتغير.',
    summary:
      'تحليل استراتيجيات مواءمة آجال الاستحقاق Duration Laddering، توظيف الائتمان الخاص متغير العائد، والتحوط الطبيعي متعدد العملات لحماية القيمة الحقيقية.',
  },
  'certified-feasibility-studies-guide': {
    title: 'معايير إعداد دراسات الجدوى المالية المعتمدة للمشاريع الكبرى | مجموعة العقاد',
    description:
      'العناصر الأساسية التي تطلبها البنوك والمستثمرون لاعتماد دراسة الجدوى: النفقات الرأسمالية CAPEX، صافي القيمة الحالية NPV، واختبارات التعادل.',
    summary:
      'منهجية إعداد دراسات الجدوى البنكية شاملة الدراسة السوقية الكمية، النفقات التأسيسية، حساب NPV و IRR وفترة الاسترداد المخصومة، واختبارات الضغط لثلاثة سيناريوهات.',
  },
  'wacc-capital-structure-optimization': {
    title: 'تحسين هيكل رأس المال وخفض المتوسط المرجح للتكلفة WACC | مجموعة العقاد',
    description:
      'كيف توازن الشركات بين التمويل بالملكية وأدوات الدين والتمويل المهيكل Mezzanine لتعظيم القيمة للمساهمين دون تعريض السيولة للخطر.',
    summary:
      'دراسة مالية توضح أثر خفض WACC بمقدار 150 نقطة أساس على القيمة العادلة للشركات النامية، ومتى يتفوق التمويل الهجين Mezzanine على زيادة حقوق الملكية.',
  },
  'family-office-wealth-governance': {
    title: 'حوكمة الثروات العائلية وصياغة سياسة الاستثمار المؤسسي IPS | مجموعة العقاد',
    description:
      'منظومة حوكمة الثروات للمكاتب العائلية: صياغة ميثاق الاستثمار IPS، تقسيم السيولة لثلاث طبقات، وضبط سقوف التركز.',
    summary:
      'دليل هيكلة سياسة الاستثمار المكتوبة IPS للفصل بين الأصول التشغيلية والمحافظ السائلة، وتوزيع رأس المال عبر طبقات السيولة والدخل الثابت والنمو طويل الأجل.',
  },
  'private-credit-risk-assessment': {
    title: 'منهجية قراءة الملاءة المالية وتقييم مخاطر الائتمان الخاص | مجموعة العقاد',
    description:
      'الأدوات الكمية لتقييم الجدارة الائتمانية للشركات: تحليل Altman Z-Score، دورة التحول النقدي، والتعهدات المالية الوقائية.',
    summary:
      'فحص عملي لجودة التحصيل النقدي (OCF / Net Income)، تحديد مخاطر التركز في المبيعات، وتصميم التعهدات الائتمانية الوقائية قبل الإقراض الخاص.',
  },
};

function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/articles') {
    return {
      title: 'الأبحاث والدراسات المالية المتخصصة | مجموعة العقاد',
      description:
        'مكتبة الأبحاث التحليلية حول هيكلة الصكوك، تقييم الشركات DCF، الفحص النافي للجهالة M&A، والتحوط المالي.',
      canonicalPath: '/articles',
      noscriptHeading: 'الأبحاث والدراسات المالية — مجموعة العقاد',
      noscriptBody:
        'استعرض أبحاثاً متخصصة في هيكلة الصكوك المؤسسية، التقييم المالي IVSC، دراسات الجدوى المعتمدة، والتحوط من التضخم والعملات.',
    };
  }

  if (clean.startsWith('/articles/')) {
    const slug = decodeURIComponent(clean.replace('/articles/', ''));
    const article = ARTICLE_SEO_META[slug];
    if (article) {
      return {
        title: article.title,
        description: article.description,
        canonicalPath: `/articles/${slug}`,
        noscriptHeading: article.title,
        noscriptBody: `${article.description} — ${article.summary}`,
      };
    }
  }

  if (clean === '/glossary') {
    return {
      title: 'قاموس المصطلحات المالية وهيكلة الصفقات | مجموعة العقاد',
      description:
        'موسوعة المصطلحات المالية: WACC، IRR، NPV، DSCR، EBITDA، SPV، تقارير جودة الأرباح QoE، ومعايير IVSC و AAOIFI.',
      canonicalPath: '/glossary',
      noscriptHeading: 'قاموس المصطلحات المالية والاستثمارية',
      noscriptBody:
        'شروحات دقيقة للمعايير والمؤشرات المعتمدة في التقييم المالي، هيكلة الصكوك، والفحص النافي للجهالة.',
    };
  }

  if (clean === '/about') {
    return {
      title: 'عن مجموعة العقاد للاستشارات والاستثمارات المالية | El Akkad Group',
      description:
        'تعرف على رسالة مجموعة العقاد ومنهجيتنا في تقديم الاستشارات المالية المستقلة، التقييم المؤسسي، والأبحاث الرقمية.',
      canonicalPath: '/about',
      noscriptHeading: 'عن مجموعة العقاد للاستشارات والاستثمارات المالية',
      noscriptBody:
        'بيت خبرة استشاري رقمي مستقل متخصص في التحليل المالي الكمي، هيكلة الصفقات المؤسسية، وإعداد دراسات الجدوى المعتمدة.',
    };
  }

  if (clean === '/faq') {
    return {
      title: 'الأسئلة الشائعة والإيضاحات الاستشارية | مجموعة العقاد',
      description:
        'إجابات شاملة حول خدمات الاستشارات المالية، مدة دراسات الجدوى، هيكلة الصكوك، سرية البيانات، والامتثال التنظيمي.',
      canonicalPath: '/faq',
      noscriptHeading: 'الأسئلة الشائعة — مجموعة العقاد',
      noscriptBody:
        'إجابات تفصيلية حول طبيعة الخدمات الاستشارية، معايير IVSC و AAOIFI، وضوابط حماية السرية.',
    };
  }

  if (clean === '/contact') {
    return {
      title: 'تواصل معنا وطلب استشارة مالية | مجموعة العقاد',
      description:
        'تواصل مباشرة مع مكتب الاستشارات المالية لمجموعة العقاد عبر البريد الرسمي mohamed.karam@el-akkad.org أو نموذج الطلب المشفر.',
      canonicalPath: '/contact',
      noscriptHeading: 'التواصل والاستشارات الرقمية — مجموعة العقاد',
      noscriptBody:
        'أرسل طلب استشارة مالية سرية مباشرة عبر المنصة أو تواصل مع مكتبنا الرقمي: mohamed.karam@el-akkad.org.',
    };
  }

  if (clean === '/privacy-policy' || clean === '/privacy') {
    return {
      title: 'سياسة الخصوصية وحماية البيانات وملفات الارتباط | مجموعة العقاد',
      description:
        'سياسة الخصوصية لموقع el-akkad.org، حماية بيانات الاستشارات، وملفات تعريف الارتباط الخاصة بخدمات التحليل والإعلانات Google AdSense.',
      canonicalPath: '/privacy-policy',
      noscriptHeading: 'سياسة الخصوصية وحماية البيانات',
      noscriptBody:
        'تلتزم مجموعة العقاد بحماية سرية بيانات الزوار وتوضح سياسة استخدام ملفات تعريف الارتباط وإعلانات Google AdSense.',
    };
  }

  if (clean === '/terms') {
    return {
      title: 'الشروط والأحكام واتفاقية الاستخدام | مجموعة العقاد',
      description:
        'الشروط القانونية وضوابط استخدام الأبحاث المالية والحاسبات التفاعلية المنشورة على موقع مجموعة العقاد el-akkad.org.',
      canonicalPath: '/terms',
      noscriptHeading: 'الشروط والأحكام واتفاقية الاستخدام',
      noscriptBody:
        'اتفاقية استخدام المحتوى البحثي والأدوات التحليلية وحقوق الملكية الفكرية على منصة el-akkad.org.',
    };
  }

  if (clean === '/disclaimer') {
    return {
      title: 'إخلاء المسؤولية المالية والتنظيمية | مجموعة العقاد',
      description:
        'الإفصاح التنظيمي وحدود النمذجة المالية للمقالات البحثية والحاسبات الاسترشادية على موقع مجموعة العقاد.',
      canonicalPath: '/disclaimer',
      noscriptHeading: 'إخلاء المسؤولية المالية والتنظيمية',
      noscriptBody:
        'المحتوى المنشور على المنصة مخصص لأغراض التثقيف المالي والنمذجة الاسترشادية ولا يمثل طرحاً عاماً أو توصية استثمارية ملزمة.',
    };
  }

  return {
    title: 'مجموعة العقاد للاستشارات والاستثمارات المالية | أبحاث وهندسة مالية',
    description:
      'مجموعة العقاد (el-akkad.org) — بيت الخبرة الرائد في الاستشارات المالية، أبحاث هيكلة الصكوك، التقييم المؤسسي IVSC، دراسات الجدوى المعتمدة، وحاسبات المحفظة.',
    canonicalPath: '/',
    noscriptHeading: 'مجموعة العقاد للاستشارات والاستثمارات المالية | El Akkad Group',
    noscriptBody:
      'منصة استشارات وأبحاث مالية متخصصة في هيكلة الصكوك المؤسسية، التقييم المالي IVSC، دراسات الجدوى، والتحوط المالي.',
  };
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteSeoIntoHtml(html: string, pathname: string): string {
  const meta = getRouteSeoMeta(pathname);
  const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const noscriptBlock = `<noscript>
      <div style="max-width: 800px; margin: 40px auto; padding: 24px; font-family: sans-serif; color: #f5f5f5;">
        <h1>${escapeHtmlAttr(meta.noscriptHeading)}</h1>
        <p>${escapeHtmlAttr(meta.noscriptBody)}</p>
        <nav>
          <a href="/">الرئيسية</a> |
          <a href="/articles">الأبحاث والمقالات المالية</a> |
          <a href="/glossary">قاموس المصطلحات المالية</a> |
          <a href="/about">عن المجموعة</a> |
          <a href="/faq">الأسئلة الشائعة</a> |
          <a href="/contact">تواصل معنا</a> |
          <a href="/privacy-policy">سياسة الخصوصية</a> |
          <a href="/terms">الشروط والأحكام</a> |
          <a href="/disclaimer">إخلاء المسؤولية</a>
        </nav>
      </div>
    </noscript>`;

  out = out.replace(/<noscript>[\s\S]*?<\/noscript>/, noscriptBlock);
  return out;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // In-memory log of received consultations
  const receivedConsultations: Array<{
    timestamp: string;
    refCode: string;
    data: any;
    dispatchedTo: string;
  }> = [];

  // API endpoint: Handle Consultation Request
  app.post('/api/consultation', async (req, res) => {
    try {
      const {
        fullName,
        email,
        phone,
        investorType,
        capitalBracket,
        targetSector,
        preferredContact,
        notes,
        refCode,
      } = req.body;

      if (!fullName || !email || !phone) {
        return res.status(400).json({
          success: false,
          error: 'الاسم والبريد الإلكتروني ورقم الهاتف مطلوبة.',
        });
      }

      const generatedRef = refCode || 'AQ-' + Math.floor(100000 + Math.random() * 900000);
      const submissionTime = new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh' });

      // Build Rich HTML Email
      const emailHtml = `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0c0a09; color: #f5f5f5; margin: 0; padding: 24px; direction: rtl; }
            .container { max-width: 620px; margin: 0 auto; background-color: #171717; border: 1px solid #2e2e2e; border-radius: 12px; overflow: hidden; }
            .header { background: linear-gradient(135deg, #1c1917, #0c0a09); border-bottom: 2px solid #f59e0b; padding: 28px 24px; text-align: center; }
            .header h1 { margin: 0; font-size: 20px; color: #fbbf24; font-weight: bold; }
            .header p { margin: 6px 0 0; font-size: 13px; color: #a8a29e; }
            .ref-badge { display: inline-block; background-color: #292524; border: 1px solid #44403c; color: #fbbf24; font-family: monospace; font-size: 16px; font-weight: bold; padding: 6px 14px; border-radius: 6px; margin-top: 12px; }
            .content { padding: 24px; }
            .field-row { margin-bottom: 16px; border-bottom: 1px solid #262626; padding-bottom: 12px; }
            .field-label { font-size: 12px; color: #a3a3a3; margin-bottom: 4px; font-weight: 600; text-transform: uppercase; }
            .field-value { font-size: 15px; color: #ffffff; font-weight: 500; }
            .notes-box { background-color: #0f0f10; border: 1px solid #27272a; padding: 14px; border-radius: 8px; color: #e5e5e5; font-size: 14px; line-height: 1.6; white-space: pre-wrap; }
            .footer { background-color: #0f0f10; border-top: 1px solid #262626; padding: 16px 24px; text-align: center; font-size: 12px; color: #737373; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>مجموعة العقاد للاستشارات والاستثمارات المالية</h1>
              <p>طلب استشارة مالية استراتيجية جديد عبر الموقع الإلكتروني</p>
              <div class="ref-badge">${generatedRef}</div>
            </div>
            <div class="content">
              <div class="field-row">
                <div class="field-label">اسم العميل / المستثمر</div>
                <div class="field-value">${fullName}</div>
              </div>
              <div class="field-row">
                <div class="field-label">البريد الإلكتروني للعميل</div>
                <div class="field-value"><a href="mailto:${email}" style="color: #fbbf24; text-decoration: none;">${email}</a></div>
              </div>
              <div class="field-row">
                <div class="field-label">رقم الهاتف / واتساب</div>
                <div class="field-value"><a href="tel:${phone}" style="color: #fbbf24; text-decoration: none;">${phone}</a></div>
              </div>
              <div class="field-row">
                <div class="field-label">تصنيف المستثمر</div>
                <div class="field-value">${investorType || 'غير محدد'}</div>
              </div>
              <div class="field-row">
                <div class="field-label">نطاق رأس المال المستهدف</div>
                <div class="field-value" style="color: #34d399;">${capitalBracket || 'غير محدد'}</div>
              </div>
              <div class="field-row">
                <div class="field-label">المجال الاستشاري / الاستثماري المطلوب</div>
                <div class="field-value">${targetSector || 'استشارة عامة'}</div>
              </div>
              <div class="field-row">
                <div class="field-label">طريقة التواصل والاستشارة المفضلة</div>
                <div class="field-value">${preferredContact || 'جلسة مرئية'}</div>
              </div>
              ${notes ? `
                <div class="field-row" style="border-bottom: none;">
                  <div class="field-label">تفاصيل وملاحظات الاستشارة</div>
                  <div class="notes-box">${notes}</div>
                </div>
              ` : ''}
            </div>
            <div class="footer">
              تاريخ الإرسال: ${submissionTime} | مرسل تلقائياً إلى: ${TARGET_CONSULTATION_EMAIL}
            </div>
          </div>
        </body>
        </html>
      `;

      // Plain text fallback
      const emailText = `
طلب استشارة مالية جديد - مجموعة العقاد
المرجع: ${generatedRef}
تاريخ الطلب: ${submissionTime}
المستلم: ${TARGET_CONSULTATION_EMAIL}

بيانات العميل:
- الاسم: ${fullName}
- البريد: ${email}
- الهاتف: ${phone}
- التصنيف: ${investorType || 'مستثمر'}
- نطاق رأس المال: ${capitalBracket || 'غير محدد'}
- المجال المطلوب: ${targetSector || 'استشارة مالية'}
- طريقة التواصل: ${preferredContact || 'جلسة افتراضية'}
- التفاصيل والملاحظات: ${notes || 'لا توجد ملاحظات إضافية'}
      `.trim();

      console.log(`[Consultation Request] Dispatched to ${TARGET_CONSULTATION_EMAIL} for client ${fullName} (${email}) - Ref: ${generatedRef}`);

      // Attempt SMTP transport if configured via environment variables
      if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          });

          await transporter.sendMail({
            from: process.env.SMTP_FROM || `"El Akkad Financial Portal" <${process.env.SMTP_USER}>`,
            to: TARGET_CONSULTATION_EMAIL,
            replyTo: email,
            subject: `[استشارة مالية جديدة ${generatedRef}] ${fullName}`,
            text: emailText,
            html: emailHtml,
          });

          console.log(`[Email Dispatched via SMTP] to ${TARGET_CONSULTATION_EMAIL} successfully!`);
        } catch (emailErr) {
          console.error('[SMTP Send Error]:', emailErr);
        }
      }

      // Attempt FormSubmit background email delivery
      try {
        await fetch(`https://formsubmit.co/ajax/${TARGET_CONSULTATION_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Origin': 'https://el-akkad.org',
            'Referer': 'https://el-akkad.org/consultation',
          },
          body: JSON.stringify({
            _subject: `[طلب استشارة مالية جديد ${generatedRef}] ${fullName}`,
            _template: 'table',
            _captcha: 'false',
            'الرقم المرجعي': generatedRef,
            'اسم العميل': fullName,
            'البريد الإلكتروني': email,
            'رقم الهاتف': phone,
            'تصنيف المستثمر': investorType || 'مستثمر مؤهل',
            'نطاق رأس المال': capitalBracket || 'غير محدد',
            'المجال المطلوب': targetSector || 'استشارة مالية عامة',
            'طريقة التواصل': preferredContact || 'جلسة افتراضية',
            'تفاصيل الاستشارة': notes || 'لا توجد ملاحظات إضافية',
            'تاريخ ووقت الطلب': submissionTime,
          }),
        });
        console.log(`[FormSubmit Dispatch] Notification triggered to ${TARGET_CONSULTATION_EMAIL}`);
      } catch (fErr) {
        console.warn('[FormSubmit Dispatch Warning]:', fErr);
      }

      receivedConsultations.push({
        timestamp: new Date().toISOString(),
        refCode: generatedRef,
        data: req.body,
        dispatchedTo: TARGET_CONSULTATION_EMAIL,
      });

      return res.status(200).json({
        success: true,
        refCode: generatedRef,
        targetEmail: TARGET_CONSULTATION_EMAIL,
        message: 'تم إرسال طلب الاستشارة المالية بنجاح.',
      });
    } catch (err: any) {
      console.error('[Consultation API Error]:', err);
      return res.status(500).json({
        success: false,
        error: 'حدث خطأ أثناء معالجة الطلب، يرجى المحاولة لاحقاً.',
      });
    }
  });

  // Health / consultation info endpoint
  app.get('/api/consultation/target', (req, res) => {
    res.json({
      targetEmail: TARGET_CONSULTATION_EMAIL,
      status: 'active',
    });
  });

  // Explicit crawler static files (works consistently in dev & production)
  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').sendFile(path.resolve(__dirname, 'public', 'robots.txt'));
  });
  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml').sendFile(path.resolve(__dirname, 'public', 'sitemap.xml'));
  });
  app.get('/ads.txt', (req, res) => {
    res.type('text/plain').sendFile(path.resolve(__dirname, 'public', 'ads.txt'));
  });

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const rendered = injectRouteSeoIntoHtml(distIndexHtml, req.path);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(rendered);
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const rendered = injectRouteSeoIntoHtml(template, req.path);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(rendered);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
    console.log(`📬 Consultation requests targeted to: ${TARGET_CONSULTATION_EMAIL}`);
  });
}

startServer();
