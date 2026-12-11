/* =====================================================================
   AVORA website — shared script for every page.
   Edit CONFIG below with the company's real contact details.
   ===================================================================== */
const CONFIG = {
  whatsapp: '',            // e.g. '201001234567' (country code + number, digits only) — shows WhatsApp buttons
  phone: '',               // e.g. '+20 100 123 4567'
  email: '',               // e.g. 'hello@avora.com' — enquiry forms open an email to this address
  apiBase: '',             // optional: AVORA platform API URL, e.g. 'https://api.avora.com' — stores enquiries as leads
  social: {
    facebook: 'https://web.facebook.com/avoraforrealestate/',
    instagram: 'https://www.instagram.com/avoraforrealestate/',
    tiktok: 'https://www.tiktok.com/@avoraforrealestate',
  },
};

const DATA = window.DATA;
const PAGE = document.body.dataset.page;

const T = {
en: {
  skip: 'Skip to content', lang: 'العربية', homeLink: 'Home',
  nav: { properties: 'Properties', projects: 'Projects', investment: 'Investment', about: 'About', insights: 'Insights', contact: 'Contact', talk: 'Talk to our team' },
  hero: { explore: 'Explore properties', discover: 'Discover AVORA' },
  s: { buy: 'Buy', rent: 'Rent', any: 'Buy or rent', category: 'Property type', anyCat: 'Any type', city: 'City', anyCity: 'Any city', maxPrice: 'Max price (EGP)', anyPrice: 'No limit', search: 'Search',
    keyword: 'Search by area, title or reference code', clear: 'Clear filters', more: 'Show more',
    sort: { featured: 'Featured first', price_asc: 'Price: low to high', price_desc: 'Price: high to low', area_desc: 'Largest area' },
    none: 'No properties match these filters', noneHint: 'Try removing a filter, or tell our team what you need.', count: (n) => (n === 1 ? '1 property' : n + ' properties') },
  home: { featured: 'Featured properties', featuredSub: 'A selection of listings our advisors are presenting this month.', viewAll: 'View all properties',
    categories: 'Explore by property type', categoriesSub: 'Six asset classes, each with its own specialists.', explore: 'Explore',
    projects: 'Featured projects', projectsSub: 'Developments we market on behalf of their developers.', allProjects: 'All projects',
    investment: 'Investment opportunities', investmentSub: 'Land, operating assets and income property — presented with the facts we can verify, never with promised returns.', allInvestment: 'All opportunities',
    why: 'Why AVORA', about: 'About AVORA', readAbout: 'Read about AVORA', services: 'What we do', insights: 'Market insights', insightsSub: 'Guides and analysis from our advisors.', allInsights: 'All insights',
    philosophy: 'Philosophy', mission: 'Mission', vision: 'Vision' },
  pages: {
    properties: ['Properties', 'Residential, commercial, administrative, industrial, hospitality and land — search everything AVORA is presenting.'],
    projects: ['Projects', 'Developments marketed by AVORA, with information verified with each developer.'],
    investment: ['Investment opportunities', 'Land, operating assets and income-producing property. We show asking prices, sizes and development status as held on record — never projected returns.'],
    about: ['About AVORA', ''], insights: ['Market insights', 'Guides and analysis from the AVORA team.'],
    contact: ['Contact AVORA', 'Tell us what you are looking for, or ask about a listing. An advisor replies within one working day.'],
    notFound: ['This page isn’t here', 'The page may have moved. Try the homepage or search properties.'],
  },
  d: { type: 'Type', location: 'Location', area: 'Area', invType: 'Investment type', devStatus: 'Development status', asking: 'Asking price', beds: 'Bedrooms', baths: 'Bathrooms', status: 'Status',
    developer: 'Developer', from: 'From', unitTypes: 'Unit types', onReq: 'Price on request', ask: 'Ask about this property', similar: 'Similar properties', notFound: 'This property is no longer listed.', back: 'Back to properties' },
  avail: { available: 'Available', reserved: 'Reserved', sold: 'Sold', rented: 'Rented' },
  ps: { planning: 'Planning', launching: 'Launching', under_construction: 'Under construction', ready: 'Ready', delivered: 'Delivered' },
  tx: { sale: 'For sale', rent: 'For rent' },
  card: { featured: 'Featured', sample: 'Sample listing', ref: 'Ref.', beds: (n) => n + ' bed' + (n > 1 ? 's' : ''), baths: (n) => n + ' bath' + (n > 1 ? 's' : '') },
  units: { sqm: 'm²', feddan: 'feddan', acre: 'acres', hectare: 'ha' }, per: { per_month: '/ month', per_year: '/ year', per_sqm: '/ m²' },
  inv: { disclaimer: 'Information is provided for marketing purposes and is not investment advice. Verify all details independently before making a decision.' },
  about: { approach: 'How we work' },
  c: { wa: 'WhatsApp', call: 'Call', email: 'Email', follow: 'Follow AVORA' },
  form: { title: 'Tell us what you’re looking for', name: 'Full name', phone: 'Phone number', phoneHint: 'Include your country code, e.g. +20 100 123 4567', email: 'Email (optional)', msg: 'Message',
    consent: 'I agree to AVORA contacting me about this enquiry.', send: 'Send enquiry', req: 'This field is required', done: 'Thank you — your enquiry is ready.',
    doneMail: 'Your email app has opened with the enquiry. Send it to reach our team.', doneApi: 'Your enquiry is with our team. Reference: ',
    preview: 'Preview mode: this site is not yet connected to an inbox. Reach us on social media in the meantime.', again: 'Send another enquiry', fail: 'We couldn’t send your enquiry. Please try again.', sending: 'Sending…' },
  f: { desc: 'Premium real estate marketing across Egypt and the Arab region.', company: 'Company', types: 'Property types', contact: 'Contact', rights: (y) => '© ' + y + ' AVORA. All rights reserved.' },
  sampleNote: 'This is sample data shown while the site is being built. It is not a real property.',
},
ar: {
  skip: 'تخطَّ إلى المحتوى', lang: 'English', homeLink: 'الرئيسية',
  nav: { properties: 'العقارات', projects: 'المشروعات', investment: 'الاستثمار', about: 'عن أفورا', insights: 'رؤى السوق', contact: 'تواصل معنا', talk: 'تحدث مع فريقنا' },
  hero: { explore: 'استكشف العقارات', discover: 'تعرّف على أفورا' },
  s: { buy: 'شراء', rent: 'إيجار', any: 'شراء أو إيجار', category: 'نوع العقار', anyCat: 'كل الأنواع', city: 'المدينة', anyCity: 'كل المدن', maxPrice: 'أعلى سعر (جنيه)', anyPrice: 'بلا حد', search: 'بحث',
    keyword: 'ابحث بالمنطقة أو العنوان أو الرقم المرجعي', clear: 'مسح الفلاتر', more: 'عرض المزيد',
    sort: { featured: 'المميز أولاً', price_asc: 'السعر: من الأقل', price_desc: 'السعر: من الأعلى', area_desc: 'الأكبر مساحة' },
    none: 'لا توجد عقارات تطابق هذه الفلاتر', noneHint: 'جرّب إزالة أحد الفلاتر، أو أخبر فريقنا بما تحتاجه.', count: (n) => (n === 1 ? 'عقار واحد' : n === 2 ? 'عقاران' : n.toLocaleString('ar-EG') + (n >= 3 && n <= 10 ? ' عقارات' : ' عقار')) },
  home: { featured: 'عقارات مميزة', featuredSub: 'مختارات من العقارات التي يعرضها مستشارونا هذا الشهر.', viewAll: 'عرض كل العقارات',
    categories: 'تصفح حسب نوع العقار', categoriesSub: 'ست فئات من الأصول، لكل منها متخصصون.', explore: 'استكشف',
    projects: 'مشروعات مميزة', projectsSub: 'مشروعات نسوّقها نيابة عن مطوريها.', allProjects: 'كل المشروعات',
    investment: 'فرص استثمارية', investmentSub: 'أراضٍ وأصول تشغيلية وعقارات مدرة للدخل — نعرضها بالمعلومات التي يمكننا التحقق منها، دون وعود بعوائد.', allInvestment: 'كل الفرص',
    why: 'لماذا أفورا', about: 'عن أفورا', readAbout: 'اقرأ عن أفورا', services: 'ماذا نقدم', insights: 'رؤى السوق', insightsSub: 'أدلة وتحليلات من مستشارينا.', allInsights: 'كل المقالات',
    philosophy: 'فلسفتنا', mission: 'الرسالة', vision: 'الرؤية' },
  pages: {
    properties: ['العقارات', 'سكني وتجاري وإداري وصناعي وفندقي وأراضٍ — ابحث في كل ما تعرضه أفورا.'],
    projects: ['المشروعات', 'مشروعات تسوّقها أفورا، بمعلومات موثقة من كل مطور.'],
    investment: ['فرص استثمارية', 'أراضٍ وأصول تشغيلية وعقارات مدرة للدخل. نعرض الأسعار المطلوبة والمساحات وحالة التطوير كما هي مسجلة لدينا، ولا ننشر عوائد متوقعة.'],
    about: ['عن أفورا', ''], insights: ['رؤى السوق', 'أدلة وتحليلات من فريق أفورا.'],
    contact: ['تواصل مع أفورا', 'أخبرنا بما تبحث عنه أو اسأل عن عقار معين. يرد أحد مستشارينا خلال يوم عمل واحد.'],
    notFound: ['هذه الصفحة غير موجودة', 'ربما نُقلت الصفحة. جرّب الصفحة الرئيسية أو ابحث عن عقار.'],
  },
  d: { type: 'النوع', location: 'الموقع', area: 'المساحة', invType: 'نوع الاستثمار', devStatus: 'حالة التطوير', asking: 'السعر المطلوب', beds: 'غرف النوم', baths: 'الحمامات', status: 'الحالة',
    developer: 'المطور', from: 'يبدأ من', unitTypes: 'أنواع الوحدات', onReq: 'السعر عند الطلب', ask: 'اسأل عن هذا العقار', similar: 'عقارات مشابهة', notFound: 'هذا العقار لم يعد معروضاً.', back: 'العودة للعقارات' },
  avail: { available: 'متاح', reserved: 'محجوز', sold: 'تم البيع', rented: 'تم التأجير' },
  ps: { planning: 'قيد التخطيط', launching: 'إطلاق جديد', under_construction: 'تحت الإنشاء', ready: 'جاهز', delivered: 'تم التسليم' },
  tx: { sale: 'للبيع', rent: 'للإيجار' },
  card: { featured: 'مميز', sample: 'إعلان تجريبي', ref: 'مرجع', beds: (n) => n.toLocaleString('ar-EG') + ' غرف', baths: (n) => n.toLocaleString('ar-EG') + ' حمام' },
  units: { sqm: 'م²', feddan: 'فدان', acre: 'أكر', hectare: 'هكتار' }, per: { per_month: '/ شهرياً', per_year: '/ سنوياً', per_sqm: '/ م²' },
  inv: { disclaimer: 'المعلومات مقدمة لأغراض تسويقية وليست نصيحة استثمارية. تحقق من جميع التفاصيل بشكل مستقل قبل اتخاذ أي قرار.' },
  about: { approach: 'كيف نعمل' },
  c: { wa: 'واتساب', call: 'اتصال', email: 'البريد', follow: 'تابع أفورا' },
  form: { title: 'أخبرنا بما تبحث عنه', name: 'الاسم بالكامل', phone: 'رقم الهاتف', phoneHint: 'أضف كود الدولة، مثال: ‎+20 100 123 4567', email: 'البريد الإلكتروني (اختياري)', msg: 'الرسالة',
    consent: 'أوافق على تواصل أفورا معي بخصوص هذا الطلب.', send: 'إرسال الطلب', req: 'هذا الحقل مطلوب', done: 'شكراً لك — طلبك جاهز.',
    doneMail: 'فُتح تطبيق البريد بطلبك. أرسله ليصل إلى فريقنا.', doneApi: 'وصل طلبك إلى فريقنا. الرقم المرجعي: ',
    preview: 'وضع المعاينة: الموقع غير متصل ببريد بعد. تواصل معنا عبر مواقع التواصل الاجتماعي حالياً.', again: 'إرسال طلب آخر', fail: 'تعذّر إرسال طلبك. حاول مرة أخرى.', sending: 'جارٍ الإرسال…' },
  f: { desc: 'تسويق عقاري متميز في مصر والمنطقة العربية.', company: 'الشركة', types: 'أنواع العقارات', contact: 'التواصل', rights: (y) => '© ' + y + ' أفورا. جميع الحقوق محفوظة.' },
  sampleNote: 'هذه بيانات تجريبية تُعرض أثناء بناء الموقع، وليست عقاراً حقيقياً.',
},
};

/* ---------------- helpers ---------------- */
let L = (() => { try { const s = localStorage.getItem('avora_lang'); if (s === 'en' || s === 'ar') return s; } catch (e) {} return /^en/i.test(navigator.language) ? 'en' : 'ar'; })();
const tr = () => T[L];
const $ = (id) => document.getElementById(id);
const pick = (o, b) => (o ? o[b + (L === 'ar' ? 'Ar' : 'En')] || o[b + (L === 'ar' ? 'En' : 'Ar')] || '' : '');
const bi = (v) => (v ? v[L] || v[L === 'ar' ? 'en' : 'ar'] || '' : '');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (v, o = {}) => new Intl.NumberFormat(L === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2, ...o }).format(v);
const money = (v, c, compact) => {
  if (compact && v >= 1e5) return nf(v, { notation: 'compact', maximumFractionDigits: v >= 1e7 ? 0 : 1 }) + ' ' + c;
  try { return new Intl.NumberFormat(L === 'ar' ? 'ar-EG' : 'en-US', { style: 'currency', currency: c, maximumFractionDigits: 0, currencyDisplay: c === 'USD' || c === 'EUR' ? 'symbol' : 'code' }).format(v); } catch (e) { return nf(v) + ' ' + c; }
};
const price = (p, compact) => (p.priceType === 'on_request' || p.price == null ? tr().d.onReq : money(p.price, p.currency, compact) + (tr().per[p.priceType] ? ' ' + tr().per[p.priceType] : ''));
const area = (p) => { const v = p.totalArea ?? p.landArea; return v == null ? '' : nf(v) + ' ' + tr().units[p.areaUnit]; };
const place = (p) => [pick(p.district, 'name'), pick(p.city, 'name')].filter(Boolean).join(L === 'ar' ? '، ' : ', ');
const typeOf = (p) => (p.sub ? pick(p.sub, 'name') : pick(DATA.categories.find((c) => c.slug === p.cat), 'name'));
const img = (src, alt = '', eager) => (src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} onerror="this.outerHTML='<div class=ph></div>'">` : '<div class="ph"></div>');
const usdRate = { EGP: 49.5, AED: 3.6725, SAR: 3.75, USD: 1 };
const toEgp = (p) => (p.price == null ? null : (p.price / (usdRate[p.currency] || 1)) * usdRate.EGP);
const params = new URLSearchParams(location.search);
const intro = (key, crumbs = []) => {
  const [title, sub] = tr().pages[key];
  return `<header class="intro"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">${tr().homeLink}</a>${[...crumbs, title].map((c) => `<span aria-hidden="true">/</span><span>${esc(c)}</span>`).join('')}</nav>
    <h1 class="h-lg">${esc(title)}</h1>${sub ? `<p class="lede">${esc(sub)}</p>` : ''}</div></header>`;
};

/* ---------------- shared building blocks ---------------- */
const ICON = {
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.6c0 3.6-2.9 5.6-5.6 5.6-3 0-5.5-2.3-5.5-5.4 0-3.4 3-5.8 6.4-5.3v2.8c-1.6-.4-3.4.6-3.4 2.4 0 1.5 1.2 2.6 2.6 2.6 1.6 0 2.7-1.1 2.7-3V3h2.8z"/></svg>',
};
const SOCIAL_NAMES = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' };
const socialLinks = () => `<div class="social">${Object.entries(CONFIG.social).filter(([, u]) => u).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${ICON[k] || ''}${SOCIAL_NAMES[k] || k}</a>`).join('')}</div>`;

function card(p, i) {
  const d = tr(), facts = [area(p), p.bedrooms ? d.card.beds(p.bedrooms) : '', p.bathrooms ? d.card.baths(p.bathrooms) : ''].filter(Boolean);
  return `<article class="card hover"><a href="property.html?code=${encodeURIComponent(p.code)}" style="position:absolute;inset:0;z-index:3" aria-label="${esc(pick(p, 'title'))}"></a>
   <div class="img">${img(p.mainImage, pick(p, 'title'), i < 2)}<div class="tag">${p.availability !== 'available' ? `<span>${d.avail[p.availability]}</span>` : ''}${p.isFeatured && p.availability === 'available' ? `<span class="lt">${d.card.featured}</span>` : ''}<span class="smp">${d.card.sample}</span></div></div>
   <p class="meta">${esc(typeOf(p))}${place(p) ? ` <span style="color:#B8B4AC">/</span> ${esc(place(p))}` : ''}</p>
   <h3>${esc(pick(p, 'title'))}</h3><p class="price">${esc(price(p))}</p>
   ${facts.length ? `<p class="facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</p>` : ''}<p class="ref">${d.card.ref} <bdi dir="ltr">${p.code}</bdi></p></article>`;
}
function projectRow(p) {
  const d = tr();
  return `<article class="prow hover"><div class="img">${img(p.mainImage, pick(p, 'name'))}<div class="tag"><span class="smp">${d.card.sample}</span></div></div><div>
    <p class="small" style="color:var(--stone)">${esc([pick(p.developer, 'name'), pick(p.city, 'name')].filter(Boolean).join(' / '))}</p><h3 class="h-md" style="margin-top:.5rem">${esc(pick(p, 'name'))}</h3>
    <dl>${p.category ? `<div><dt>${d.d.type}</dt><dd>${esc(pick(p.category, 'name'))}</dd></div>` : ''}<div><dt>${d.d.status}</dt><dd>${d.ps[p.status] || p.status}</dd></div>
    ${p.unitTypes.length ? `<div style="grid-column:1/-1"><dt>${d.d.unitTypes}</dt><dd>${esc(p.unitTypes.map((u) => u[L]).join(L === 'ar' ? '، ' : ', '))}</dd></div>` : ''}
    <div><dt>${d.d.from}</dt><dd style="font-weight:500">${p.startingPrice ? money(p.startingPrice, p.currency, true) : d.d.onReq}</dd></div></dl>
    <a class="link small" style="display:inline-block;margin-top:1.25rem" href="contact.html?about=${encodeURIComponent(pick(p, 'name'))}">${d.nav.talk}</a></div></article>`;
}
const invRows = (list) => list.map((p) => `<tr onclick="location.href='property.html?code=${encodeURIComponent(p.code)}'"><td><a href="property.html?code=${encodeURIComponent(p.code)}">${esc(pick(p.sub, 'name') || p.cat)}</a></td><td>${esc(place(p))}</td><td>${esc(area(p))}</td><td>${esc(pick(p, 'investmentType'))}</td><td>${esc(pick(p, 'developmentStatus'))}</td><td>${esc(price(p, true))}</td></tr>`).join('');
const invTable = (list) => { const d = tr().d; return `<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>${d.type}</th><th>${d.location}</th><th>${d.area}</th><th>${d.invType}</th><th>${d.devStatus}</th><th>${d.asking}</th></tr></thead><tbody>${invRows(list)}</tbody></table></div>`; };
const postCard = (p) => `<article class="post hover"><div class="img">${img(p.coverImage)}</div><p class="small" style="color:var(--stone);margin-top:1rem">${esc(pick(p.category, 'name'))} / ${new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'long' }).format(new Date(p.publishedAt))}</p><h3 style="font-size:1.5rem;margin-top:.5rem">${esc(pick(p, 'title'))}</h3><p class="muted" style="margin-top:.75rem">${esc(pick(p, 'excerpt'))}</p></article>`;
function actions(msg) {
  const d = tr().c;
  return [CONFIG.whatsapp && `<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${esc(CONFIG.whatsapp)}?text=${encodeURIComponent(msg)}">${d.wa}</a>`,
    CONFIG.phone && `<a class="btn btn-out" href="tel:${esc(CONFIG.phone.replace(/\s/g, ''))}">${d.call}</a>`,
    CONFIG.email && `<a class="btn btn-out" href="mailto:${esc(CONFIG.email)}">${d.email}</a>`].filter(Boolean).join('');
}

/* ---------------- header & footer ---------------- */
const NAV = [['properties', 'properties.html'], ['projects', 'projects.html'], ['investment', 'investment.html'], ['about', 'about.html'], ['insights', 'insights.html'], ['contact', 'contact.html']];
function chrome() {
  const d = tr();
  const links = (cls) => NAV.map(([k, href]) => `<a ${cls ? `class="${cls}"` : ''} href="${href}" ${PAGE === k || (PAGE === 'property' && k === 'properties') ? 'aria-current="page"' : ''}>${d.nav[k]}</a>`).join('');
  $('site-header').innerHTML = `<a href="#main" class="skip">${d.skip}</a>
  <header class="top ${PAGE === 'home' ? '' : 'solid'}" id="top"><div class="wrap hbar">
    <a href="index.html" class="logo" aria-label="AVORA"><img class="mk" src="logo-mark.png" alt="" width="173" height="240"><img class="wm wm-gold" src="logo-word.png" alt="" width="520" height="106"><img class="wm wm-dark" src="logo-word-dark.png" alt="" width="520" height="106"></a>
    <nav class="main" aria-label="Main">${links()}</nav>
    <div class="hright"><button class="lang" data-lang-toggle lang="${L === 'ar' ? 'en' : 'ar'}">${d.lang}</button><a href="contact.html" class="btn btn-dark cta">${d.nav.talk}</a>
      <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="drawer" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
  </div></header>
  <div id="drawer" aria-hidden="true"><nav aria-label="Mobile"><a class="big" href="index.html">${d.homeLink}</a>${links('big')}</nav>
    <div style="display:flex;gap:.75rem;border-top:1px solid rgba(252,251,248,.15);padding-top:1.5rem"><a href="contact.html" class="btn btn-light">${d.nav.talk}</a><button class="btn btn-ghost" data-lang-toggle>${d.lang}</button></div></div>`;
  $('site-footer').innerHTML = `<footer><div class="wrap"><div class="fgrid">
    <div><a class="logo logo-foot" href="index.html" aria-label="AVORA"><img class="mk" src="logo-mark.png" alt="" width="173" height="240"><img class="wm" src="logo-word.png" alt="" width="520" height="106"></a><p style="margin:1.5rem 0;max-width:20rem;color:rgba(252,251,248,.6)">${d.f.desc}</p>${socialLinks()}</div>
    <div><h4>${d.f.company}</h4><ul>${NAV.map(([k, h]) => `<li><a href="${h}">${d.nav[k]}</a></li>`).join('')}</ul></div>
    <div><h4>${d.f.types}</h4><ul>${DATA.categories.map((c) => `<li><a href="properties.html?cat=${c.slug}">${esc(pick(c, 'name'))}</a></li>`).join('')}</ul></div>
    <div><h4>${d.f.contact}</h4><ul>${[CONFIG.phone && `<li dir="ltr"><a href="tel:${esc(CONFIG.phone.replace(/\s/g, ''))}">${esc(CONFIG.phone)}</a></li>`, CONFIG.whatsapp && `<li><a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">${d.c.wa}</a></li>`, CONFIG.email && `<li><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li>`, `<li><a href="contact.html">${d.nav.contact}</a></li>`].filter(Boolean).join('')}</ul></div>
  </div><div class="fbot" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem"><span>${d.f.rights(new Date().getFullYear())}</span><button class="lang" style="color:inherit;padding:0" data-lang-toggle>${d.lang}</button></div></div></footer>`;
  const hdr = $('top'), drawer = $('drawer'), btn = $('menuBtn');
  const onScroll = () => hdr.classList.toggle('solid', (PAGE !== 'home' || scrollY > 24) && !drawer.classList.contains('open'));
  window.onscroll = onScroll; onScroll();
  const close = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); btn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; onScroll(); };
  btn.onclick = () => { if (drawer.classList.contains('open')) return close(); drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); btn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; hdr.classList.remove('solid'); };
}

/* ---------------- enquiry form ---------------- */
function renderForm(box, subject, title) {
  const f = tr().form, id = Math.random().toString(36).slice(2, 7);
  box.innerHTML = `<form class="form" novalidate><h3 style="font-size:1.6rem">${esc(title)}</h3>
   <div><label class="lbl" for="n${id}">${f.name}</label><input class="field" id="n${id}" name="fullName" autocomplete="name"></div>
   <div><label class="lbl" for="p${id}">${f.phone}</label><input class="field" id="p${id}" name="phone" type="tel" dir="ltr" placeholder="+20 100 123 4567" style="text-align:${L === 'ar' ? 'right' : 'left'}"></div>
   <div><label class="lbl" for="e${id}">${f.email}</label><input class="field" id="e${id}" name="email" type="email" dir="ltr" style="text-align:${L === 'ar' ? 'right' : 'left'}"></div>
   <div><label class="lbl" for="m${id}">${f.msg}</label><textarea class="field" id="m${id}" name="message" rows="4">${subject ? esc(subject + '\n') : ''}</textarea></div>
   <label style="display:flex;gap:.75rem;align-items:flex-start;font-size:.875rem;color:var(--stone-d);cursor:pointer"><input type="checkbox" name="consent" style="margin-top:.3rem;accent-color:#171717"> <span>${f.consent}</span></label>
   <p class="errmsg" data-msg role="alert"></p><button class="btn btn-dark" style="width:100%" type="submit">${f.send}</button></form>`;
  const form = box.querySelector('form'), started = Date.now();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    form.querySelectorAll('.errmsg:not([data-msg])').forEach((x) => x.remove()); form.querySelectorAll('.err').forEach((x) => x.classList.remove('err'));
    const v = Object.fromEntries(new FormData(form)), errs = {};
    if (!v.fullName || v.fullName.trim().length < 2) errs.fullName = f.req;
    if (!/^\+?[1-9]\d{6,15}$/.test((v.phone || '').replace(/[\s\-().]/g, ''))) errs.phone = f.phoneHint;
    if (!v.consent) errs.consent = f.req;
    for (const [k, m] of Object.entries(errs)) { const el = form.elements[k]; if (k !== 'consent') el.classList.add('err'); (k === 'consent' ? el.closest('label') : el).insertAdjacentHTML('afterend', `<p class="errmsg">${m}</p>`); }
    if (Object.keys(errs).length) { form.querySelector('.err')?.focus(); return; }
    const btn = form.querySelector('button');
    if (CONFIG.apiBase) {
      btn.disabled = true; btn.textContent = f.sending;
      try {
        const r = await fetch(CONFIG.apiBase.replace(/\/$/, '') + '/api/v1/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fullName: v.fullName, phone: v.phone, email: v.email || null, message: v.message || null, preferredLanguage: L, consent: true, startedAt: started, source: 'website_form', sourceUrl: location.href, utmSource: params.get('utm_source') || undefined, utmMedium: params.get('utm_medium') || undefined, utmCampaign: params.get('utm_campaign') || undefined }) });
        const j = await r.json(); if (!r.ok) throw 0; return done(box, f.doneApi + (j.ref || ''), subject, title);
      } catch (_) { form.querySelector('[data-msg]').textContent = f.fail; btn.disabled = false; btn.textContent = f.send; return; }
    }
    if (CONFIG.email) { location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject || 'AVORA enquiry')}&body=${encodeURIComponent(`${v.fullName}\n${v.phone}\n${v.email || ''}\n\n${v.message || ''}`)}`; return done(box, f.doneMail, subject, title); }
    done(box, f.preview, subject, title, true);
  });
}
function done(box, msg, subject, title, showSocial) {
  const f = tr().form;
  box.innerHTML = `<div role="status" style="background:var(--ivory);border-radius:1.25rem;padding:1.75rem"><h3 style="font-size:1.5rem">${f.done}</h3><p class="muted" style="margin-top:.75rem">${esc(msg)}</p>${showSocial ? `<div style="margin-top:1.25rem">${socialLinks()}</div>` : ''}<button class="link" style="margin-top:1.25rem;background:none;border:0;cursor:pointer" type="button">${f.again}</button></div>`;
  box.querySelector('button.link').onclick = () => renderForm(box, subject, title);
}

/* ---------------- pages ---------------- */
const PAGES = {
  home() {
    const d = tr(), H = DATA.home;
    const featured = DATA.properties.filter((p) => p.isFeatured && p.availability === 'available').slice(0, 8);
    const cats = DATA.categories.map((c) => [c.slug, pick(c, 'name')]);
    const cities = DATA.cities.filter((c) => DATA.properties.some((p) => p.city && p.city.slug === c.slug)).map((c) => [c.slug, pick(c, 'name')]);
    const opt = (list) => list.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
    return `
    <section class="hero"><div class="bg"><picture><source media="(max-width:767px)" srcset="${esc(H.hero.mobileImageUrl || H.hero.imageUrl)}">${img(H.hero.imageUrl, '', true)}</picture></div>
      <div class="wrap" style="padding-top:10rem;padding-bottom:3rem">
        <h1 class="h-xl">${bi(H.hero.headline).split(/(?<=[.؟!…])\s+/).map((l) => `<span><span>${esc(l)}</span></span>`).join('')}</h1>
        <p class="fade" style="margin-top:1.75rem;max-width:36rem;font-size:1.125rem;color:rgba(252,251,248,.8)">${esc(bi(H.hero.subline))}</p>
        <div class="up" style="display:flex;flex-wrap:wrap;gap:.75rem;margin-top:2rem"><a href="properties.html" class="btn btn-light">${d.hero.explore}</a><a href="about.html" class="btn btn-ghost">${d.hero.discover}</a></div>
        <form class="search up" action="properties.html" method="get" role="search">
          <div style="padding:.35rem 1rem 0"><div class="seg" role="radiogroup"><input type="hidden" name="type" value="sale" id="hsType"><button type="button" class="on" data-type="sale">${d.s.buy}</button><button type="button" data-type="rent">${d.s.rent}</button></div></div>
          <div class="sgrid">
            <label><small>${d.s.category}</small><select name="cat"><option value="">${d.s.anyCat}</option>${opt(cats)}</select></label>
            <label><small>${d.s.city}</small><select name="city"><option value="">${d.s.anyCity}</option>${opt(cities)}</select></label>
            <label><small>${d.s.maxPrice}</small><input name="max" inputmode="numeric" placeholder="${d.s.anyPrice}"></label>
            <button class="sgo" type="submit" aria-label="${d.s.search}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
          </div></form></div></section>
    <section class="sec"><div class="wrap"><div class="shead"><div><h2 class="h-lg">${d.home.featured}</h2><p class="muted">${d.home.featuredSub}</p></div><a class="link" href="properties.html">${d.home.viewAll}</a></div>
      <div class="grid4">${featured.map(card).join('')}</div></div></section>
    <section class="ivory"><div class="wrap sec"><div class="shead"><div><h2 class="h-lg">${d.home.categories}</h2><p class="muted">${d.home.categoriesSub}</p></div></div>
      <div class="mosaic">${DATA.categories.slice(0, 6).map((c, i) => { const n = DATA.properties.filter((p) => p.cat === c.slug).length; return `<a class="tile t${i}" href="properties.html?cat=${c.slug}">${img(c.imageUrl)}<h3>${esc(pick(c, 'name'))}</h3><p>${esc(pick(c, 'description'))}</p><span class="go"><b>${d.home.explore}</b>${n ? ` &nbsp;<span style="opacity:.6">${d.s.count(n)}</span>` : ''}</span></a>`; }).join('')}</div></div></section>
    <section class="sec"><div class="wrap"><div class="shead"><div><h2 class="h-lg">${d.home.projects}</h2><p class="muted">${d.home.projectsSub}</p></div><a class="link" href="projects.html">${d.home.allProjects}</a></div>${DATA.projects.slice(0, 2).map(projectRow).join('')}</div></section>
    <section class="dark"><div class="wrap sec"><div class="shead"><div><h2 class="h-lg">${d.home.investment}</h2><p style="color:rgba(252,251,248,.65)">${d.home.investmentSub}</p></div><a class="link" style="color:var(--paper)" href="investment.html">${d.home.allInvestment}</a></div>
      ${invTable(DATA.properties.filter((p) => p.isInvestment).slice(0, 4))}</div></section>
    <section class="sec"><div class="wrap"><h2 class="h-lg" style="margin-bottom:3rem">${d.home.why}</h2><div class="g3">${(H.pillars || []).map((x) => `<div class="pillar"><h3>${esc(bi(x.title))}</h3><p>${esc(bi(x.body))}</p></div>`).join('')}</div></div></section>
    <section class="ivory"><div class="wrap sec about"><div class="img">${img(H.about.imageUrl)}</div><div><h2 class="h-lg">${d.home.about}</h2><p class="muted" style="margin-top:1.5rem;font-size:1.2rem">${esc(bi(H.about.intro))}</p>
      <a href="about.html" class="btn btn-dark" style="margin-top:2rem">${d.home.readAbout}</a></div></div></section>
    <section class="sec"><div class="wrap"><div class="shead"><div><h2 class="h-lg">${d.home.insights}</h2><p class="muted">${d.home.insightsSub}</p></div><a class="link" href="insights.html">${d.home.allInsights}</a></div><div class="g3">${DATA.posts.filter((p) => pick(p, 'title')).map(postCard).join('')}</div></div></section>
    <section class="dark cta">${img(H.finalCta.imageUrl)}<div class="wrap" style="padding:clamp(7rem,12vw,10rem) clamp(1.25rem,4vw,3rem)"><h2 class="h-xl" style="max-width:14ch">${esc(bi(H.finalCta.headline))}</h2>
      <p style="margin-top:1.5rem;max-width:32rem;font-size:1.125rem;color:rgba(252,251,248,.75)">${esc(bi(H.finalCta.subline))}</p>
      <div style="display:flex;flex-wrap:wrap;gap:.75rem;margin-top:2.5rem"><a href="contact.html" class="btn btn-light">${d.nav.talk}</a><a href="properties.html" class="btn btn-ghost">${d.hero.explore}</a></div></div></section>`;
  },

  properties() {
    const d = tr().s;
    return `${intro('properties')}<section class="wrap" style="padding-bottom:6rem"><div class="filters">
      <span class="count" id="count" aria-live="polite"></span><input class="field" id="fQ" type="search" placeholder="${d.keyword}" aria-label="${d.keyword}">
      <select class="field" id="fType" aria-label="${d.any}"></select><select class="field" id="fCat" aria-label="${d.category}"></select><select class="field" id="fCity" aria-label="${d.city}"></select>
      <select class="field" id="fSort" aria-label="Sort"></select><button class="btn btn-out" id="fClear" style="min-height:2.5rem">${d.clear}</button></div>
      <div class="grid4" id="grid"></div><div style="text-align:center;margin-top:3rem"><button class="btn btn-out" id="more">${d.more}</button></div></section>`;
  },

  property() {
    const d = tr(), p = DATA.properties.find((x) => x.code === params.get('code'));
    if (!p) return `${intro('properties')}<div class="wrap" style="padding-bottom:6rem"><div class="empty"><h2 class="h-md">${d.d.notFound}</h2><a class="btn btn-dark" style="margin-top:1.5rem" href="properties.html">${d.d.back}</a></div></div>`;
    document.title = `${pick(p, 'title')} | AVORA`;
    const kf = [[d.d.type, typeOf(p)], [d.d.area, area(p)], p.bedrooms && [d.d.beds, nf(p.bedrooms)], p.bathrooms && [d.d.baths, nf(p.bathrooms)], [d.d.status, d.avail[p.availability]]].filter((x) => x && x[1]);
    const same = DATA.properties.filter((x) => x.code !== p.code && x.cat === p.cat && x.availability === 'available').slice(0, 4);
    const others = DATA.properties.filter((x) => x.cat === p.cat && x.code !== p.code && x.mainImage && x.mainImage !== p.mainImage).slice(0, 2);
    const msg = L === 'ar' ? `مرحباً أفورا، أنا مهتم بـ ${pick(p, 'title')} (${p.code}).` : `Hello AVORA, I'm interested in ${pick(p, 'title')} (${p.code}).`;
    document.body.classList.toggle('has-mbar', !!actions(msg));
    return `<header class="intro" style="padding-bottom:2rem"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">${d.homeLink}</a><span aria-hidden="true">/</span><a href="properties.html">${d.nav.properties}</a><span aria-hidden="true">/</span><a href="properties.html?cat=${p.cat}">${esc(pick(DATA.categories.find((c) => c.slug === p.cat), 'name'))}</a><span aria-hidden="true">/</span><span dir="ltr">${p.code}</span></nav>
      <p class="small" style="color:var(--stone);margin-top:1.5rem">${esc(typeOf(p))}</p><h1 class="h-lg" style="margin-top:.5rem">${esc(pick(p, 'title'))}</h1><p class="lede" style="margin-top:.75rem">${esc(place(p))}</p>
      <div class="chips-row" style="margin-top:1.25rem"><span class="chip" style="cursor:default">${d.tx[p.transactionType]}</span><span class="chip" style="cursor:default">${d.avail[p.availability]}</span><span class="chip" style="cursor:default" dir="ltr">${p.code}</span></div></div></header>
    <div class="wrap"><div class="pd-gallery"><div class="img">${img(p.mainImage, pick(p, 'title'), true)}</div><div class="pd-side" style="display:grid;grid-template-rows:1fr 1fr;gap:.5rem">${others.map((o) => `<div class="img">${img(o.mainImage)}</div>`).join('') || '<div class="img"><div class="ph"></div></div><div class="img"><div class="ph"></div></div>'}</div></div>
      <p class="note" style="margin-top:1rem">${d.sampleNote}</p></div>
    <div class="wrap pd"><div>
      <p style="font-family:var(--display);font-size:2rem">${esc(price(p))}</p>
      <dl class="kf">${kf.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      ${p.isInvestment ? `<div class="box" style="margin-top:2rem"><dl class="kf" style="border:0;margin:0;padding:0;grid-template-columns:1fr 1fr"><div><dt>${d.d.invType}</dt><dd>${esc(pick(p, 'investmentType'))}</dd></div><div><dt>${d.d.devStatus}</dt><dd>${esc(pick(p, 'developmentStatus'))}</dd></div></dl><p class="small muted" style="margin-top:1rem">${d.inv.disclaimer}</p></div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:2rem">${actions(msg)}</div>
      <div style="margin-top:2.5rem"><h2 style="font-size:1.4rem;margin-bottom:1rem">${d.c.follow}</h2>${socialLinks()}</div>
    </div><aside><div class="box sticky" id="pform"></div></aside></div>
    ${same.length ? `<section class="ivory"><div class="wrap sec"><h2 class="h-md" style="margin-bottom:2.5rem">${d.d.similar}</h2><div class="grid4">${same.map(card).join('')}</div></div></section>` : ''}
    ${actions(msg) ? `<div class="mbar">${actions(msg)}</div>` : ''}`;
  },

  projects() { return `${intro('projects')}<div class="wrap" style="padding-bottom:6rem">${DATA.projects.map(projectRow).join('')}</div>`; },

  investment() {
    const list = DATA.properties.filter((p) => p.isInvestment);
    return `${intro('investment')}<section class="dark"><div class="wrap sec">${invTable(list)}<p class="small" style="margin-top:1.5rem;max-width:40rem;color:rgba(252,251,248,.45)">${tr().inv.disclaimer}</p></div></section>
      <section class="sec"><div class="wrap"><div class="grid4">${list.map(card).join('')}</div></div></section>`;
  },

  about() {
    const d = tr(), H = DATA.home, a = H.about;
    const steps = L === 'ar' ? [['نستمع', 'نبدأ بما تحتاجه وميزانيتك وجدولك الزمني.'], ['ننتقي', 'نرشح فقط العقارات التي يمكننا الوقوف خلفها.'], ['نرافقك', 'من المعاينة إلى التفاوض إلى العقد، يبقى مستشارك معك.']]
      : [['Listen', 'We start with what you need, your budget and your timeline.'], ['Curate', 'We shortlist only properties we can stand behind.'], ['Accompany', 'From viewing to negotiation to contract, an advisor stays with you.']];
    return `${intro('about')}<div class="wrap"><p class="lede" style="max-width:48rem;font-size:1.25rem;color:var(--stone-d);margin-top:-1rem">${esc(bi(a.intro))}</p>
      <div class="img" style="aspect-ratio:21/9;border-radius:1.5rem;margin-top:3rem">${img(a.imageUrl, '', true)}</div></div>
    <section class="sec"><div class="wrap g3">${['philosophy', 'mission', 'vision'].map((k) => `<div class="pillar"><h2 style="font-size:1.9rem">${d.home[k]}</h2><p>${esc(bi(a[k]))}</p></div>`).join('')}</div></section>
    <section class="dark"><div class="wrap sec"><h2 class="h-lg">${d.about.approach}</h2><ol class="steps" style="margin-top:3rem">${steps.map(([t, b], i) => `<li><b>${nf(i + 1)}</b><h3>${t}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
    <section class="sec"><div class="wrap"><h2 class="h-lg" style="margin-bottom:2.5rem">${d.home.services}</h2>${DATA.services.map((s) => `<div class="svc"><h2>${esc(bi(s.title))}</h2><p>${esc(bi(s.body))}</p></div>`).join('')}</div></section>
    <section class="ivory"><div class="wrap sec"><h2 class="h-lg" style="margin-bottom:3rem">${d.home.why}</h2><div class="g3">${(H.pillars || []).map((x) => `<div class="pillar"><h3>${esc(bi(x.title))}</h3><p>${esc(bi(x.body))}</p></div>`).join('')}</div>
      <a href="contact.html" class="btn btn-dark" style="margin-top:3rem">${d.nav.talk}</a></div></section>`;
  },

  insights() { return `${intro('insights')}<div class="wrap" style="padding-bottom:6rem"><div class="g3">${DATA.posts.filter((p) => pick(p, 'title')).map(postCard).join('')}</div></div>`; },

  contact() {
    const d = tr();
    return `${intro('contact')}<section class="wrap contact" style="padding-bottom:6rem"><div>
      ${actions(L === 'ar' ? 'مرحباً أفورا،' : 'Hello AVORA,') ? `<div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:2.5rem">${actions(L === 'ar' ? 'مرحباً أفورا،' : 'Hello AVORA,')}</div>` : ''}
      <h2 style="font-size:1.5rem;margin-bottom:1rem">${d.c.follow}</h2>${socialLinks()}</div><div class="box" id="cform"></div></section>`;
  },

  notFound() { const d = tr(); return `${intro('notFound')}<div class="wrap" style="padding-bottom:8rem;display:flex;gap:.75rem;flex-wrap:wrap"><a class="btn btn-dark" href="index.html">${d.homeLink}</a><a class="btn btn-out" href="properties.html">${d.hero.explore}</a></div>`; },
};

/* ---------------- properties page behaviour ---------------- */
const st = { type: params.get('type') || '', cat: params.get('cat') || '', city: params.get('city') || '', max: (params.get('max') || '').replace(/[^\d]/g, ''), q: params.get('q') || '', sort: 'featured', shown: 12 };
function results() {
  const q = st.q.trim().toLowerCase();
  const r = DATA.properties.filter((p) => p.availability !== 'sold' && p.availability !== 'rented'
    && (!st.type || p.transactionType === st.type) && (!st.cat || p.cat === st.cat) && (!st.city || (p.city && p.city.slug === st.city))
    && (!st.max || (toEgp(p) != null && toEgp(p) <= Number(st.max)))
    && (!q || [p.titleEn, p.titleAr, p.code, p.district && p.district.nameEn, p.district && p.district.nameAr, p.city && p.city.nameEn, p.city && p.city.nameAr].some((x) => x && x.toLowerCase().includes(q))));
  const k = (p) => toEgp(p) ?? Infinity;
  if (st.sort === 'price_asc') r.sort((a, b) => k(a) - k(b));
  else if (st.sort === 'price_desc') r.sort((a, b) => (toEgp(b) ?? -1) - (toEgp(a) ?? -1));
  else if (st.sort === 'area_desc') r.sort((a, b) => (b.totalArea ?? b.landArea ?? 0) - (a.totalArea ?? a.landArea ?? 0));
  else r.sort((a, b) => b.isFeatured - a.isFeatured);
  return r;
}
function syncUrl() { const u = new URLSearchParams(); for (const k of ['type', 'cat', 'city', 'max', 'q']) if (st[k]) u.set(k, st[k]); history.replaceState(null, '', 'properties.html' + (u.toString() ? '?' + u : '')); }
function renderGrid() {
  const r = results(), d = tr().s;
  $('count').textContent = d.count(r.length);
  $('grid').innerHTML = r.length ? r.slice(0, st.shown).map(card).join('') : `<div class="empty" style="grid-column:1/-1"><h3 class="h-md">${d.none}</h3><p class="muted" style="margin-top:1rem">${d.noneHint}</p><a href="contact.html" class="btn btn-dark" style="margin-top:1.5rem">${tr().nav.talk}</a></div>`;
  $('more').style.display = r.length > st.shown ? '' : 'none';
  syncUrl();
}
function initProperties() {
  const d = tr().s, opt = (sel, list, any, val) => { sel.innerHTML = `<option value="">${any}</option>` + list.map(([v, l]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${esc(l)}</option>`).join(''); };
  const fill = () => {
    opt($('fCat'), DATA.categories.map((c) => [c.slug, pick(c, 'name')]), d.anyCat, st.cat);
    opt($('fCity'), DATA.cities.filter((c) => DATA.properties.some((p) => p.city && p.city.slug === c.slug)).map((c) => [c.slug, pick(c, 'name')]), d.anyCity, st.city);
    opt($('fType'), [['sale', d.buy], ['rent', d.rent]], d.any, st.type);
    $('fSort').innerHTML = Object.entries(d.sort).map(([k, v]) => `<option value="${k}" ${k === st.sort ? 'selected' : ''}>${v}</option>`).join('');
    $('fQ').value = st.q;
  };
  fill();
  const on = (id, key) => ($(id).onchange = () => { st[key] = $(id).value; st.shown = 12; renderGrid(); });
  on('fType', 'type'); on('fCat', 'cat'); on('fCity', 'city'); on('fSort', 'sort');
  let qt; $('fQ').oninput = () => { clearTimeout(qt); qt = setTimeout(() => { st.q = $('fQ').value; st.shown = 12; renderGrid(); }, 250); };
  $('fClear').onclick = () => { Object.assign(st, { type: '', cat: '', city: '', max: '', q: '', shown: 12 }); fill(); renderGrid(); };
  $('more').onclick = () => { st.shown += 12; renderGrid(); };
  renderGrid();
}

/* ---------------- boot ---------------- */
function render() {
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  const key = PAGES[PAGE] ? PAGE : 'notFound';
  const titles = { home: L === 'ar' ? 'أفورا — وكالة تسويق عقاري' : 'AVORA — Real Estate Marketing Agency' };
  document.title = titles[key] || `${(tr().pages[key] || [tr().nav[key]])[0]} | AVORA`;
  chrome();
  $('main').innerHTML = PAGES[key]();
  if (key === 'home') document.querySelectorAll('.seg button').forEach((b) => (b.onclick = () => { document.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b)); $('hsType').value = b.dataset.type; }));
  if (key === 'properties') initProperties();
  if (key === 'property' && $('pform')) { const p = DATA.properties.find((x) => x.code === params.get('code')); renderForm($('pform'), `${p.code} — ${pick(p, 'title')}`, tr().d.ask); }
  if (key === 'contact') renderForm($('cform'), params.get('about') || '', tr().form.title);
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-lang-toggle]')) { L = L === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('avora_lang', L); } catch (_) {} document.body.style.overflow = ''; render(); }
});
render();
