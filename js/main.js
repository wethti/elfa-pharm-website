/* ============================================
   ELFA PHARM — Main JavaScript
   Language Switcher + Animations + Interactions
   ============================================ */

'use strict';

/* ---- Language System ---- */
const TRANSLATIONS = {
  ua: {
    /* NAV */
    'nav.home':       'Головна',
    'nav.about':      'Про компанію',
    'nav.products':   'Продукція',
    'nav.problems':   'Проблеми шкіри',
    'nav.catalog':    'Компоненти',
    'nav.blog':       'Блог',
    'nav.contacts':   'Контакти',
    /* FOOTER */
    'footer.tagline': "Краса бере початок зі здоров'я",
    'footer.desc':    'Міжнародний бренд інноваційних фармацевтичних та косметичних засобів для дерматологічного догляду за шкірою.',
    'footer.nav':     'Навігація',
    'footer.products':'Продукція',
    'footer.contacts':'Контакти',
    'footer.copyright':'© 2026 Elfa Pharm. Усі права захищені.',
    'footer.privacy': 'Політика конфіденційності',
    'footer.terms':   'Умови використання',
    /* HERO */
    'hero.eyebrow':   'Дерматологічна косметика',
    'hero.title':     "Краса бере початок <em>зі здоров'я</em>",
    'hero.subtitle':  'Наукові формули, розроблені дерматологами для щоденного догляду за шкірою.',
    'hero.cta1':      'Обрати засіб',
    'hero.cta2':      'Пройти тест',
    'hero.scroll':    'Гортайте вниз',
    /* STATS */
    'stat.founded.label': 'Рік заснування',
    'stat.countries.label': 'Країн присутності',
    'stat.lines.label': 'Ліній продукції',
    'stat.cert.label': 'ISO GMP',
    'stat.cert.num':   'Сертифікат',
    /* PRODUCTS SECTION */
    'products.eyebrow': 'Лінії продукції',
    'products.title':   'Наукові формули для кожного типу шкіри',
    'products.subtitle':'Три спеціалізовані лінії, розроблені разом із дерматологами.',
    'products.view':    'Детальніше',
    /* ATOPI */
    'atopi.name':   'Atopi Med',
    'atopi.desc':   'Спеціалізований догляд для атопічної та чутливої шкіри. Гіпоалергенні формули з потрійним ліпідним комплексом.',
    'atopi.badge':  'Чутлива шкіра',
    /* HYALURON */
    'hyaluron.name': 'Hyaluron5 Med',
    'hyaluron.desc': 'Революційний комплекс з 5 молекул гіалуронової кислоти різного розміру та термальною водою з Піренеїв.',
    'hyaluron.badge':'Зволоження',
    /* INTIMO */
    'intimo.name':  'Intimo+ Med',
    'intimo.desc':  'Делікатний догляд для інтимної гігієни. Підтримує природний pH-баланс та мікрофлору.',
    'intimo.badge': 'Інтимний догляд',
    /* QUIZ */
    'quiz.eyebrow': 'Персональний підбір',
    'quiz.title':   'Знайдіть ідеальний засіб',
    'quiz.subtitle':'Пройдіть короткий тест — і ми порекомендуємо лінію, яка підходить саме вашому типу шкіри.',
    'quiz.cta':     'Пройти тест',
    /* BLOG */
    'blog.eyebrow': 'Блог',
    'blog.title':   'Наука про красу',
    'blog.subtitle':'Статті дерматологів та косметологів про здоров\'я шкіри.',
    'blog.more':    'Читати далі →',
    'blog.all':     'Всі статті',
    /* ABOUT TEASER */
    'about.eyebrow': 'Про компанію',
    'about.title':   'Понад 25 років інновацій',
    'about.text1':   'Заснована в 1997 році, Elfa Pharm сьогодні є міжнародним брендом, продукція якого представлена в 25 країнах світу.',
    'about.text2':   'Наша місія — забезпечити кожному доступ до ефективних, безпечних та науково обґрунтованих засобів догляду за шкірою.',
    'about.cta':     'Дізнатися більше',
    /* ABOUT PAGE */
    'about.page.eyebrow':  'Наша компанія',
    'about.page.title':    "Elfa Pharm — там, де наука зустрічається з красою",
    'about.page.subtitle': 'Міжнародний бренд з понад 25-річним досвідом у сфері дерматологічної косметики.',
    'about.mission.eyebrow': 'Наша місія',
    'about.mission.title':   'Ефективний та комфортний догляд за шкірою',
    'about.mission.text1':   'Ми вважаємо, що краса бере початок зі здоров\'я. Тому кожен наш продукт розробляється на перетині фармакології та косметології — з ретельно підібраними активними компонентами та передовими технологіями виробництва.',
    'about.mission.text2':   'Сувора дерматологічна перевірка та міжнародні сертифікати якості гарантують, що кожен засіб Elfa Pharm забезпечує максимально ефективний та безпечний догляд.',
    'about.history.eyebrow': 'Наша історія',
    'about.history.title':   'Від локального виробника до міжнародного бренду',
    'about.certs.eyebrow':   'Визнання',
    'about.certs.title':     'Нагороди та сертифікати',
    'about.values.eyebrow':  'Наші цінності',
    'about.values.title':    'Чому обирають Elfa Pharm',
    /* CONTACTS PAGE */
    'contacts.page.eyebrow': 'Зв\'яжіться з нами',
    'contacts.page.title':   'Ми завжди готові допомогти',
    'contacts.page.subtitle':'Наша команда готова відповісти на будь-які запитання.',
    'contacts.phone.label':  'Телефон',
    'contacts.email.label':  'Електронна пошта',
    'contacts.hours.label':  'Робочі години',
    'contacts.hours.value':  'Пн–Пт, 9:00–18:00',
    'contacts.where.eyebrow':'Де нас знайти',
    'contacts.where.title':  'Аптеки та магазини',
    'contacts.where.subtitle':'Продукція Elfa Pharm доступна в аптеках та магазинах по всій Україні.',
    'contacts.online.eyebrow':'Онлайн замовлення',
    'contacts.online.title': 'Придбайте онлайн',
    /* SKIN PROBLEMS */
    'problems.eyebrow': 'Проблеми шкіри та волосся',
    'problems.title':   'Знайдіть рішення для вашої шкіри',
    'problems.subtitle':'Оберіть тип проблеми, щоб дізнатися про рекомендовані засоби Elfa Pharm.',
    /* COMPONENTS */
    'catalog.eyebrow': 'Каталог компонентів',
    'catalog.title':   'Активні інгредієнти',
    'catalog.subtitle':'Ретельно відібрані науково доведені компоненти, які складають основу наших формул.',
    /* BLOG PAGE */
    'blog.page.eyebrow': 'Наш блог',
    'blog.page.title':   'Наука про красу та здоров\'я шкіри',
    'blog.page.subtitle':'Статті, поради та дослідження від наших дерматологів.',
    /* COMMON */
    'common.products.cta': 'Вся продукція',
    'common.learn.more':   'Докладніше',
    'common.read.more':    'Читати далі',
  },

  en: {
    /* NAV */
    'nav.home':       'Home',
    'nav.about':      'About',
    'nav.products':   'Products',
    'nav.problems':   'Skin Concerns',
    'nav.catalog':    'Ingredients',
    'nav.blog':       'Blog',
    'nav.contacts':   'Contact',
    /* FOOTER */
    'footer.tagline': 'Beauty begins with health',
    'footer.desc':    'International brand of innovative pharmaceutical and cosmetic products for dermatological skin care.',
    'footer.nav':     'Navigation',
    'footer.products':'Products',
    'footer.contacts':'Contacts',
    'footer.copyright':'© 2026 Elfa Pharm. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms':   'Terms of Use',
    /* HERO */
    'hero.eyebrow':   'Dermatological Cosmetics',
    'hero.title':     'Beauty begins <em>with health</em>',
    'hero.subtitle':  'Scientific formulas developed by dermatologists for exceptional daily skin care.',
    'hero.cta1':      'Find Your Product',
    'hero.cta2':      'Take the Quiz',
    'hero.scroll':    'Scroll down',
    /* STATS */
    'stat.founded.label':  'Year Founded',
    'stat.countries.label':'Countries',
    'stat.lines.label':    'Product Lines',
    'stat.cert.label':     'ISO GMP',
    'stat.cert.num':       'Certified',
    /* PRODUCTS SECTION */
    'products.eyebrow': 'Product Lines',
    'products.title':   'Scientific formulas for every skin type',
    'products.subtitle':'Three specialised lines developed with dermatologists.',
    'products.view':    'Learn more',
    /* ATOPI */
    'atopi.name':   'Atopi Med',
    'atopi.desc':   'Specialised care for atopic and sensitive skin. Hypoallergenic formulas with a triple lipid complex.',
    'atopi.badge':  'Sensitive Skin',
    /* HYALURON */
    'hyaluron.name': 'Hyaluron5 Med',
    'hyaluron.desc': 'Revolutionary complex of 5 hyaluronic acid molecules of varying sizes combined with Pyrenean thermal water.',
    'hyaluron.badge':'Deep Hydration',
    /* INTIMO */
    'intimo.name':  'Intimo+ Med',
    'intimo.desc':  'Gentle intimate hygiene care. Maintains the natural pH balance and healthy microflora.',
    'intimo.badge': 'Intimate Care',
    /* QUIZ */
    'quiz.eyebrow': 'Personalised Selection',
    'quiz.title':   'Find your perfect product',
    'quiz.subtitle':'Take a short quiz and we will recommend the line that best matches your skin type.',
    'quiz.cta':     'Start the quiz',
    /* BLOG */
    'blog.eyebrow': 'Blog',
    'blog.title':   'The science of beauty',
    'blog.subtitle':'Articles by dermatologists and cosmetologists on skin health.',
    'blog.more':    'Read more →',
    'blog.all':     'All articles',
    /* ABOUT TEASER */
    'about.eyebrow': 'About Us',
    'about.title':   'Over 25 years of innovation',
    'about.text1':   'Founded in 1997, Elfa Pharm is today an international brand present in 25 countries worldwide.',
    'about.text2':   'Our mission is to give everyone access to effective, safe, and scientifically backed skincare.',
    'about.cta':     'Learn more',
    /* ABOUT PAGE */
    'about.page.eyebrow':  'Our Company',
    'about.page.title':    'Elfa Pharm — where science meets beauty',
    'about.page.subtitle': 'An international brand with over 25 years of expertise in dermatological cosmetics.',
    'about.mission.eyebrow': 'Our Mission',
    'about.mission.title':   'Effective and comfortable skin care',
    'about.mission.text1':   'We believe beauty begins with health. Every product is developed at the intersection of pharmacology and cosmetology — with carefully selected active components and advanced manufacturing technologies.',
    'about.mission.text2':   'Rigorous dermatological testing and international quality certificates guarantee that every Elfa Pharm product delivers maximally effective and safe care.',
    'about.history.eyebrow': 'Our Story',
    'about.history.title':   'From local manufacturer to international brand',
    'about.certs.eyebrow':   'Recognition',
    'about.certs.title':     'Awards & Certificates',
    'about.values.eyebrow':  'Our Values',
    'about.values.title':    'Why choose Elfa Pharm',
    /* CONTACTS PAGE */
    'contacts.page.eyebrow': 'Get in Touch',
    'contacts.page.title':   'We are always here to help',
    'contacts.page.subtitle':'Our team is ready to answer any question.',
    'contacts.phone.label':  'Phone',
    'contacts.email.label':  'Email',
    'contacts.hours.label':  'Working Hours',
    'contacts.hours.value':  'Mon–Fri, 9:00–18:00',
    'contacts.where.eyebrow':'Where to Find Us',
    'contacts.where.title':  'Pharmacies & Stores',
    'contacts.where.subtitle':'Elfa Pharm products are available in pharmacies and stores across Ukraine.',
    'contacts.online.eyebrow':'Online Orders',
    'contacts.online.title': 'Shop Online',
    /* SKIN PROBLEMS */
    'problems.eyebrow': 'Skin & Hair Concerns',
    'problems.title':   'Find the solution for your skin',
    'problems.subtitle':'Select a concern to discover the recommended Elfa Pharm products.',
    /* COMPONENTS */
    'catalog.eyebrow': 'Ingredient Catalog',
    'catalog.title':   'Active Ingredients',
    'catalog.subtitle':'Carefully selected, scientifically proven components that form the basis of our formulas.',
    /* BLOG PAGE */
    'blog.page.eyebrow': 'Our Blog',
    'blog.page.title':   'The science of beauty and skin health',
    'blog.page.subtitle':'Articles, tips and research from our dermatologists.',
    /* COMMON */
    'common.products.cta': 'All Products',
    'common.learn.more':   'Learn more',
    'common.read.more':    'Read more',
  }
};

/* ---- Core language function ---- */
let currentLang = localStorage.getItem('elfaLang') || 'ua';

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem('elfaLang', lang);
  document.documentElement.lang = lang === 'ua' ? 'uk' : 'en';

  /* Update all i18n elements */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = TRANSLATIONS[lang][key];
    if (text === undefined) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = text;
    } else if (el.dataset.html === 'true') {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  });

  /* Update lang buttons everywhere */
  document.querySelectorAll('.lang-btn, .mobile-menu__lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ---- DOMContentLoaded ---- */
document.addEventListener('DOMContentLoaded', () => {

  /* Language buttons */
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  setLang(currentLang);

  /* ---- Navbar scroll effect ---- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('nav--scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile menu ---- */
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    const toggleMenu = (open) => {
      hamburger.classList.toggle('open', open);
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () =>
      toggleMenu(!hamburger.classList.contains('open'))
    );

    mobileMenu.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', () => toggleMenu(false))
    );

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') toggleMenu(false);
    });
  }

  /* ---- Scroll reveal with IntersectionObserver ---- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---- Animated counters ---- */
  const animateCounter = (el) => {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 2000;
    const steps    = 60;
    const increment = target / steps;
    let current = 0;
    let count   = 0;
    const timer = setInterval(() => {
      count++;
      current = Math.min(current + increment, target);
      const display = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
      el.textContent = prefix + display + suffix;
      if (count >= steps) clearInterval(timer);
    }, duration / steps);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  /* ---- Back to top ---- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    backToTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  /* ---- Active nav link ---- */
  const path = window.location.pathname;
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const filename = href.split('/').pop();
    if (filename && path.includes(filename) && filename !== 'index.html') {
      link.classList.add('active');
    }
  });

  /* ---- Staggered children animation ---- */
  document.querySelectorAll('[data-stagger]').forEach(container => {
    const delay = parseInt(container.dataset.stagger) || 80;
    container.querySelectorAll('.reveal').forEach((child, i) => {
      child.style.transitionDelay = (i * delay) + 'ms';
    });
  });
});
