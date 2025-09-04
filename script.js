/* script.js
   Language switcher (i18n) for Khidmah
   - Uses data-i18n attributes already added in HTML
   - Supports text nodes, placeholders, select option texts, and <title>
   - Persists choice in localStorage ('kh_lang')
   - Toggles dir, html lang, and body classes (lang-en / lang-ar)
*/

(() => {
  // -------------------------
  // TRANSLATIONS: add all keys you used in HTML
  // Edit/extend these strings as you like
  // -------------------------
  const translations = {
    en: {
      "meta.title": "Khidmah — Digital Services for Creators & Businesses",
      "brand": "Khidmah",
      "nav.why": "Why",
      "nav.features": "Features",
      "nav.how": "How",
      "nav.who": "Who",
      "nav.testimonials": "Testimonials",
      "nav.start": "Start Now",

      "hero.title": "Khidmah — Digital Services for Creators & Businesses",
      "hero.subtitle": "Video Editing, Social Media Management, Design, and Marketing — all tailored to your level and your country.",
      "hero.start": "Start Now",
      "hero.explore": "Explore Features",
      "hero.stat1.title": "Flexible",
      "hero.stat1.text": "Local pricing",
      "hero.stat2.title": "All-in-one",
      "hero.stat2.text": "Editing → Marketing",
      "hero.stat3.title": "Custom",
      "hero.stat3.text": "By level & industry",
      "hero.mockup.video": "Video Edit · 1080p",
      "hero.mockup.social": "Social Plan · 12 posts",
      "hero.mockup.marketing": "Marketing Audit",

      "why.title": "Why Choose Khidmah?",
      "why.lead": "Whether you’re a beginner creator or an established brand, Khidmah adapts to your needs. We offer services at flexible prices, customized to your industry, business size, and local market.",
      "why.card1.title": "Localized Pricing",
      "why.card1.text": "Prices set per country and segment to be accessible for creators and SMEs.",
      "why.card2.title": "Tailored Plans",
      "why.card2.text": "Plans adapt to skill level — beginner, intermediate, advanced — and business size.",
      "why.card3.title": "Single Workspace",
      "why.card3.text": "All services in one place: edit, design, publish, promote.",

      "features.title": "Features",
      "features.lead": "Choose the services you need. Everything customizable and delivered online.",
      "features.video.title": "Video Editing",
      "features.video.text": "Professional editing that matches your style and vision — from quick cuts to cinematic productions.",
      "features.video.link": "Get a quote →",
      "features.social.title": "Social Media Management",
      "features.social.text": "We plan, post, and analyze your content to help you grow and engage your audience.",
      "features.social.link": "See plans →",
      "features.design.title": "Design",
      "features.design.text": "Creative visuals, logos, and branding to give your content or business a professional identity.",
      "features.design.link": "Design package →",
      "features.marketing.title": "Marketing",
      "features.marketing.text": "From ad campaigns to SEO, Khidmah helps your brand reach the right audience effectively.",
      "features.marketing.link": "Start campaign →",

      "how.title": "How It Works",
      "how.step1.title": "Choose Your Service",
      "how.step1.text": "Pick the service you need and your level.",
      "how.step2.title": "Fill Out a Simple Form",
      "how.step2.text": "Brand name, colors, logo, goals — short form so we can start fast.",
      "how.step3.title": "Get a Tailored Price & Plan",
      "how.step3.text": "Automated estimate + human review for accuracy.",
      "how.step4.title": "Receive Your Service Online",
      "how.step4.text": "Delivery via platform with revisions and follow-up support.",

      "who.title": "Who We Serve",
      "who.creators.title": "Creators",
      "who.creators.text": "Beginner • Intermediate • Advanced — packages for every stage.",
      "who.business.title": "Businesses",
      "who.business.text": "Startup • Medium • Established — scalable plans for growth.",

      "testimonials.title": "Testimonials",
      "testimonials.card1.text": "“Khidmah helped me focus on creating while they handled editing and posting. Growth was immediate.”",
      "testimonials.card1.author": "— Content Creator",
      "testimonials.card2.text": "“Flexible pricing that fit our startup budget, and a clear plan tailored to our market.”",
      "testimonials.card2.author": "— Startup Founder",
      "testimonials.card3.text": "“Professional design and consistent social media strategy boosted our brand presence.”",
      "testimonials.card3.author": "— Marketing Manager",

      "contact.title": "Ready to Grow with Khidmah?",
      "contact.lead": "Tell us about your project and we’ll reply with a tailored plan.",
      "contact.email": "Email Us",
      "contact.how": "How It Works",

      "contact.form.name": "Name",
      "contact.form.namePlaceholder": "Your name",
      "contact.form.email": "Email",
      "contact.form.emailPlaceholder": "you@example.com",
      "contact.form.service": "Service",
      "contact.form.option.video": "Video Editing",
      "contact.form.option.social": "Social Media Management",
      "contact.form.option.design": "Design",
      "contact.form.option.marketing": "Marketing",
      "contact.form.message": "Message",
      "contact.form.messagePlaceholder": "Tell us briefly about your goals...",
      "contact.form.send": "Send Request",
      "contact.form.reset": "Reset",

      "footer.copy": "© {year} Khidmah. All rights reserved.",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms"
    },

    ar: {
      "meta.title": "خدمة — حلول رقمية لصنّاع المحتوى والشركات",
      "brand": "خدمة",
      "nav.why": "لماذا",
      "nav.features": "المميزات",
      "nav.how": "كيف",
      "nav.who": "من نخدم",
      "nav.testimonials": "آراء العملاء",
      "nav.start": "ابدأ الآن",

      "hero.title": "خدمة — حلول رقمية لصنّاع المحتوى والشركات",
      "hero.subtitle": "مونتاج الفيديوهات، إدارة السوشيال ميديا، التصميم، والتسويق — مخصص حسب مستواك وبلدك.",
      "hero.start": "ابدأ الآن",
      "hero.explore": "اكتشف المزايا",
      "hero.stat1.title": "مرن",
      "hero.stat1.text": "تسعير محلي",
      "hero.stat2.title": "شامل",
      "hero.stat2.text": "المونتاج → التسويق",
      "hero.stat3.title": "مخصص",
      "hero.stat3.text": "حسب المستوى والصناعة",
      "hero.mockup.video": "مونتاج · 1080p",
      "hero.mockup.social": "خطة سوشيال · 12 منشور",
      "hero.mockup.marketing": "تقييم تسويقي",

      "why.title": "لماذا تختار خدمة؟",
      "why.lead": "سواء كنت صانع محتوى مبتدئًا أو علامة تجارية قائمة، خدمة تتكيف مع احتياجاتك. نقدم خدمات بأسعار مرنة ومخصصة لصناعتك وحجم شركتك وسوق بلدك.",
      "why.card1.title": "تسعير محلي",
      "why.card1.text": "الأسعار محددة حسب البلد والقطاع لتكون في متناول المنشئين والشركات الصغيرة.",
      "why.card2.title": "خطط مخصصة",
      "why.card2.text": "الخطط تتكيف مع مستوى المهارة — مبتدئ، متوسط، متقدم — وحجم الشركة.",
      "why.card3.title": "مساحة عمل واحدة",
      "why.card3.text": "جميع الخدمات في مكان واحد: مونتاج، تصميم، نشر، وترويج.",

      "features.title": "المزايا",
      "features.lead": "اختر الخدمات التي تحتاجها. كل شيء قابل للتخصيص ويتم تسليمه عبر الإنترنت.",
      "features.video.title": "مونتاج الفيديو",
      "features.video.text": "مونتاج احترافي يناسب أسلوبك ورؤيتك — من القصات السريعة إلى الإنتاجات السينمائية.",
      "features.video.link": "احصل على عرض →",
      "features.social.title": "إدارة السوشيال ميديا",
      "features.social.text": "نخطط، ننشر، ونحلل محتواك لمساعدتك على النمو والتفاعل مع جمهورك.",
      "features.social.link": "عرض الباقات →",
      "features.design.title": "التصميم",
      "features.design.text": "تصاميم إبداعية، شعارات وهوية بصرية تمنح عملك مظهرًا احترافيًا.",
      "features.design.link": "حزمة التصميم →",
      "features.marketing.title": "التسويق",
      "features.marketing.text": "من الحملات الإعلانية إلى تحسين محركات البحث، خدمة تساعد علامتك على الوصول للجمهور الصحيح.",
      "features.marketing.link": "ابدأ الحملة →",

      "how.title": "كيف تعمل الخدمة؟",
      "how.step1.title": "اختر خدمتك",
      "how.step1.text": "اختر الخدمة التي تحتاجها ومستواك.",
      "how.step2.title": "املأ نموذج بسيط",
      "how.step2.text": "اسم العلامة، الألوان، الشعار، الأهداف — نموذج قصير لنبدأ بسرعة.",
      "how.step3.title": "احصل على سعر وخطة مخصصة",
      "how.step3.text": "تقدير آلي + مراجعة بشرية لضمان الدقة.",
      "how.step4.title": "استلم خدمتك عبر الإنترنت",
      "how.step4.text": "التسليم عبر المنصة مع تعديلات ودعم متابعة.",

      "who.title": "من نخدم",
      "who.creators.title": "صنّاع المحتوى",
      "who.creators.text": "مبتدئ • متوسط • متقدم — باقات لكل مرحلة.",
      "who.business.title": "الشركات",
      "who.business.text": "ناشئة • متوسطة • كبيرة — خطط قابلة للتوسع.",

      "testimonials.title": "آراء العملاء",
      "testimonials.card1.text": "“خدمة ساعدتني على التركيز على الإبداع بينما تولوا عملية المونتاج والنشر. كان النمو فوريًا.”",
      "testimonials.card1.author": "— Ahmed، صانع محتوى",
      "testimonials.card2.text": "“تسعير مرن يتناسب مع ميزانية شركتنا الناشئة وخطة واضحة مخصصة لسوقنا.”",
      "testimonials.card2.author": "— Sara، مؤسسة شركة",
      "testimonials.card3.text": "“تصميم احترافي واستراتيجية سوشيال متسقة عززت من حضور علامتنا.”",
      "testimonials.card3.author": "— مدير التسويق",

      "contact.title": "جاهز لتنمو مع خدمة؟",
      "contact.lead": "أخبرنا عن مشروعك وسنرد عليك بخطة مخصصة.",
      "contact.email": "راسلنا",
      "contact.how": "كيف تعمل الخدمة؟",

      "contact.form.name": "الاسم",
      "contact.form.namePlaceholder": "اسمك",
      "contact.form.email": "البريد الإلكتروني",
      "contact.form.emailPlaceholder": "you@example.com",
      "contact.form.service": "الخدمة",
      "contact.form.option.video": "مونتاج الفيديو",
      "contact.form.option.social": "إدارة السوشيال ميديا",
      "contact.form.option.design": "تصميم",
      "contact.form.option.marketing": "تسويق",
      "contact.form.message": "الرسالة",
      "phoneLabel": "رقمك",
      "contact.form.messagePlaceholder": "أخبرنا بإيجاز عن أهدافك...",
      "contact.form.send": "أرسل الطلب",
      "contact.form.reset": "إعادة تعيين",

      "footer.copy": "© {year} خدمة. جميع الحقوق محفوظة.",
      "footer.privacy": "الخصوصية",
      "footer.terms": "الشروط"
    }
  };

  // -------------------------
  // Helpers / config
  // -------------------------
  const LS_KEY = 'kh_lang';
  const DEFAULT = 'en';
  const SUPPORTED = ['en', 'ar'];

  // find language toggle button (must exist in HTML)
  const langBtn = document.getElementById('lang-toggle');

  // Utility: replace {year}
  function applyTemplate(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/\{year\}/g, new Date().getFullYear());
  }

  // Apply translations to all elements with data-i18n
  function applyTranslations(lang) {
    // add a temporary class to allow CSS transition if desired
    document.body.classList.add('lang-switching');

    // iterate elements with data-i18n
    const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
    nodes.forEach(node => {
      const key = node.getAttribute('data-i18n');
      const dict = translations[lang] || {};
      if (!(key in dict)) {
        // key not present in translations: leave existing text
        return;
      }
      const value = applyTemplate(dict[key]);

      // Special handling by element type/attribute
      const tag = node.tagName.toLowerCase();

      if (tag === 'input' || tag === 'textarea') {
        // update placeholder (not value)
        node.placeholder = value;
      } else if (tag === 'option') {
        node.textContent = value;
      } else if (node.hasAttribute('data-i18n-html')) {
        // optional: if you want HTML content instead of text, add data-i18n-html attr
        node.innerHTML = value;
      } else {
        node.textContent = value;
      }
    });

    // update <title> if present with data-i18n (or document.title fallback)
    const titleNode = document.querySelector('title[data-i18n]');
    if (titleNode) {
      const tKey = titleNode.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][tKey]) {
        document.title = applyTemplate(translations[lang][tKey]);
      }
    } else {
      // if not set via <title data-i18n>, try meta.title key
      if (translations[lang] && translations[lang]['meta.title']) {
        document.title = applyTemplate(translations[lang]['meta.title']);
      }
    }

    // update placeholders for inputs/textareas that used data-i18n on placeholder keys
    // (some of your HTML used data-i18n on input elements for placeholders)
    const inputs = Array.from(document.querySelectorAll('input[data-i18n], textarea[data-i18n]'));
    inputs.forEach(inp => {
      const key = inp.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        inp.placeholder = translations[lang][key];
      }
    });

    // Also update select options which may have data-i18n on each <option>
    const opts = Array.from(document.querySelectorAll('select option[data-i18n]'));
    opts.forEach(opt => {
      const key = opt.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        opt.textContent = translations[lang][key];
      }
    });

    // small delay to allow any CSS transition to run, then remove switching class
    window.setTimeout(() => {
      document.body.classList.remove('lang-switching');
    }, 220);
  }

  // Toggle direction, lang attributes, and body class for fonts
  function setDirectionAndFont(lang) {
    if (lang === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
      document.body.classList.add('lang-ar');
      document.body.classList.remove('lang-en');
      // optional: set inline font-family or rely on body.lang-ar CSS
      // document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', 'en');
      document.body.classList.add('lang-en');
      document.body.classList.remove('lang-ar');
      // document.body.style.fontFamily = "'Inter', sans-serif";
    }
  }

  // Persist and apply language
  function applyLanguage(lang, save = true) {
    if (!SUPPORTED.includes(lang)) lang = DEFAULT;
    setDirectionAndFont(lang);
    applyTranslations(lang);
    // update lang toggle UI (the <span> inside the button)
    if (langBtn) {
      const span = langBtn.querySelector('span');
      if (span) span.textContent = (lang === 'en') ? 'AR' : 'EN';
    }
    if (save) localStorage.setItem(LS_KEY, lang);
  }

  // get saved or guessed language
  function detectInitialLanguage() {
    const saved = localStorage.getItem(LS_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    // detect from html lang or navigator
    const htmlLang = document.documentElement.getAttribute('lang');
    if (htmlLang && SUPPORTED.includes(htmlLang)) return htmlLang;
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || navigator.userLanguage || 'en';
    if (nav.startsWith('ar')) return 'ar';
    return 'en';
  }

  // Toggle handler
  function toggleLanguage() {
    const current = localStorage.getItem(LS_KEY) || detectInitialLanguage();
    const next = current === 'en' ? 'ar' : 'en';
    applyLanguage(next, true);
  }

  // Initialize
  function init() {
    // apply initial language
    const initial = detectInitialLanguage();
    applyLanguage(initial, false);

    // wire up the lang button
    if (langBtn) {
      langBtn.addEventListener('click', toggleLanguage);
      // keyboard accessibility
      langBtn.addEventListener('keyup', (e) => {
        if (e.key === 'Enter' || e.key === ' ') toggleLanguage();
      });
    }

    // keep existing nav toggle code if present (non-destructive)
    // (Your HTML already has a small nav-toggle script - we won't override it)
  }

  // Run on DOMContentLoaded to ensure all nodes present
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

// 🗓️ تحديث السنة
document.getElementById("year").textContent = new Date().getFullYear();

// 📦 عرض الطلبات في صفحة orders.html
if (window.location.pathname.includes("orders.html")) {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const container = document.getElementById("ordersContainer");

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="order-card">
        <h3>🚫 لا يوجد طلبات</h3>
        <p>لم يتم استلام أي طلب حتى الآن.</p>
      </div>`;
  } else {
    orders.forEach((order, index) => {
      const card = document.createElement("div");
      card.className = "order-card";
      card.innerHTML = `
        <h3><i class="fa-solid fa-box"></i> طلب #${index + 1}</h3>
        <p><strong>👤 الاسم:</strong> ${order.name}</p>
        <p><strong>📧 البريد:</strong> ${order.email}</p>
        <p><strong>📞 الرقم:</strong> ${order.phone || "—"}</p>
        <p><strong>📝 الرسالة:</strong> ${order.message}</p>
        <p><em>📅 ${order.date}</em></p>
      `;
      container.appendChild(card);
    });
  }
}
