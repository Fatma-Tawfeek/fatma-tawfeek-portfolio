// Privacy Policy text for /privacy and /ar/privacy.
// Owner: please review before launch. Update `updated` and the text when something changes.
//
// Facts this is based on: contact form sent through Web3Forms, WhatsApp link (wa.me), email,
// hosting on Cloudflare Pages, fonts self-hosted (no requests to Google Fonts), Cloudflare Web Analytics
// (no cookies, no cross-site tracking, so no cookie banner needed), no other cookies or trackers.
import { links } from './site'

export interface PrivacySection {
  title: string
  /** Paragraphs; '{email}' is replaced with a mailto link */
  body: string[]
  list?: string[]
}

export interface PrivacyContent {
  updatedLabel: string
  intro: string
  sections: PrivacySection[]
}

/** Last updated (ISO date). Shown on the page, formatted per language. */
export const updated = '2026-11-16'

export const privacyEmail = links.emailAddress

const en: PrivacyContent = {
  updatedLabel: 'Last updated',
  intro:
    'This site belongs to Fatma Tawfeek, a freelance frontend and Shopify developer based in Cairo, Egypt. This page explains what personal data I receive when you visit the site or contact me, and what I do with it. In short: I only use your details to reply to you, I don’t sell them, and this site uses no cookies and doesn’t track you.',
  sections: [
    {
      title: 'Contact form',
      body: [
        'When you send the contact form, it collects your name, your email address, the type of project you choose and your message. The form is delivered by Web3Forms, a form service that receives the submission and forwards it to my email inbox. Web3Forms handles the data under its own privacy policy.',
        'I use these details only to reply to you and to discuss your project.',
      ],
    },
    {
      title: 'WhatsApp and email',
      body: [
        'If you message me on WhatsApp, I see your phone number, your WhatsApp name and the messages you send. WhatsApp is run by Meta and processes messages under its own privacy policy. If you email me, I receive your email address and your message.',
      ],
    },
    {
      title: 'Hosting',
      body: [
        'The site is hosted on Cloudflare Pages. Like any web host, Cloudflare’s servers may log technical data such as your IP address, browser type and the pages requested, to deliver the site and keep it secure. I don’t use these logs to identify visitors.',
        'Fonts are served from this site itself, so your browser doesn’t contact Google Fonts or other font services.',
      ],
    },
    {
      title: 'Cookies and analytics',
      body: [
        'To see how many people visit the site and which pages they read, I use Cloudflare Web Analytics. It’s a privacy-first analytics service: it uses no cookies and doesn’t store anything on your device, doesn’t use your IP address or other details to identify you or build a profile of you, and doesn’t track you across other websites. It only collects counts such as page views, the page that sent you here, your country, and your browser and device type.',
        'This site sets no cookies and uses no advertising trackers. If that changes, I’ll update this page and ask for your consent first where the law requires it.',
      ],
    },
    {
      title: 'How long I keep your data',
      body: [
        'I keep messages for as long as needed to reply to you and, if we work together, for the duration of the project and my business records. You can ask me to delete them at any time.',
      ],
    },
    {
      title: 'Your rights',
      body: ['Depending on where you live (for example under the GDPR in the EU and UK), you can ask me to:'],
      list: [
        'tell you what personal data I have about you',
        'correct it',
        'delete it',
        'stop using it',
      ],
    },
    {
      title: 'Contact',
      body: ['For any privacy question or request, email me at {email}. I usually reply within a day.'],
    },
  ],
}

const ar: PrivacyContent = {
  updatedLabel: 'آخر تحديث',
  intro:
    'هذا الموقع مملوك لفاطمة توفيق، مطوّرة واجهات أمامية وشوبيفاي مستقلة من القاهرة، مصر. توضح هذه الصفحة البيانات الشخصية التي تصلني عند زيارتك للموقع أو تواصلك معي، وكيف أستخدمها. باختصار: أستخدم بياناتك للرد عليك فقط، ولا أبيعها لأي جهة، والموقع لا يستخدم ملفات تعريف الارتباط (الكوكيز) ولا يتتبّعك.',
  sections: [
    {
      title: 'نموذج التواصل',
      body: [
        'عند إرسال نموذج التواصل، يتم جمع اسمك وبريدك الإلكتروني ونوع المشروع الذي تختاره ورسالتك. تُرسل البيانات عبر خدمة Web3Forms، وهي خدمة نماذج تستقبل الرسالة وتحوّلها إلى بريدي الإلكتروني، وتتعامل مع البيانات وفق سياسة الخصوصية الخاصة بها.',
        'أستخدم هذه البيانات فقط للرد عليك ومناقشة مشروعك.',
      ],
    },
    {
      title: 'واتساب والبريد الإلكتروني',
      body: [
        'إذا راسلتني على واتساب، أرى رقم هاتفك واسمك على واتساب والرسائل التي ترسلها. واتساب تديره شركة Meta ويعالج الرسائل وفق سياسة الخصوصية الخاصة به. وإذا راسلتني بالبريد الإلكتروني، يصلني عنوان بريدك ورسالتك.',
      ],
    },
    {
      title: 'الاستضافة',
      body: [
        'الموقع مستضاف على Cloudflare Pages. وكأي خدمة استضافة، قد تسجّل خوادم Cloudflare بيانات تقنية مثل عنوان IP ونوع المتصفح والصفحات المطلوبة، لتشغيل الموقع وحمايته. لا أستخدم هذه السجلات للتعرّف على الزوار.',
        'الخطوط تُحمَّل من الموقع نفسه، فلا يتصل متصفحك بخدمة Google Fonts أو أي خدمة خطوط أخرى.',
      ],
    },
    {
      title: 'ملفات تعريف الارتباط والتحليلات',
      body: [
        'لمعرفة عدد زوار الموقع والصفحات التي يقرؤونها، أستخدم Cloudflare Web Analytics، وهي خدمة تحليلات تضع الخصوصية أولًا: لا تستخدم ملفات تعريف الارتباط (الكوكيز) ولا تحفظ أي شيء على جهازك، ولا تستخدم عنوان IP أو أي بيانات أخرى للتعرّف عليك أو لبناء ملف عنك، ولا تتتبّعك عبر المواقع الأخرى. وتجمع أرقامًا إجمالية فقط، مثل عدد مشاهدات الصفحات، والصفحة التي أوصلتك إلى الموقع، ودولتك، ونوع متصفحك وجهازك.',
        'لا يستخدم هذا الموقع ملفات تعريف الارتباط (الكوكيز) ولا أدوات تتبّع إعلاني. إذا تغيّر ذلك، سأحدّث هذه الصفحة وأطلب موافقتك أولًا متى اشترط القانون ذلك.',
      ],
    },
    {
      title: 'مدة الاحتفاظ بالبيانات',
      body: [
        'أحتفظ بالرسائل طوال المدة اللازمة للرد عليك، وإذا عملنا معًا، طوال مدة المشروع وفي سجلات عملي. ويمكنك أن تطلب حذفها في أي وقت.',
      ],
    },
    {
      title: 'حقوقك',
      body: ['بحسب بلدك (مثل اللائحة العامة لحماية البيانات GDPR في أوروبا والمملكة المتحدة)، يحق لك أن تطلب مني:'],
      list: ['معرفة البيانات الشخصية التي لديّ عنك', 'تصحيحها', 'حذفها', 'التوقف عن استخدامها'],
    },
    {
      title: 'التواصل',
      body: ['لأي سؤال أو طلب يخص الخصوصية، راسلني على {email}. عادةً أرد خلال يوم.'],
    },
  ],
}

export const privacyContent = { en, ar }
