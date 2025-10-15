// assets\js\componentes\navbar.js

let Translations = {
    en: {
        nav: ['Home', 'About', 'Services', 'Portfolio', 'Contact'],
        brand: 'Concept Contracting',
    },
    ar: {
        nav: ['الرئيسية', 'من نحن', 'الخدمات', 'مشاريعنا', 'تواصل معنا'],
        brand: 'كونسبت للمقاولات',
    },
};


function renderNavbar() {
    const lang = document.documentElement.lang || 'en';
    const t = Translations[lang] || Translations.en;

    const navbar = document.createElement('header');
    navbar.className = 'main-header';
    navbar.innerHTML = `
    <nav class="navbar navbar-expand-lg">
      <div class="container d-flex align-items-center justify-content-between">
        <!-- Logo + Name -->
        <div class="d-flex align-items-center">
          <a class="navbar-brand d-flex align-items-center" href="index.html">
            <img src="assets/image/logo-white.webp" alt="${t.brand}" class="logo">
            <h1 class="brand-name">${t.brand}</h1>
          </a>
        </div>

        <!-- Toggle Button -->
        <button class="navbar-toggler mx-auto" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false"
          aria-label="Toggle navigation">
          <div class="spans d-flex flex-column align-items-end gap-2">
            <span class="span1"></span>
            <span class="span2"></span>
            <span class="span3"></span>
          </div>
        </button>

        <!-- Nav Links -->
        <div class="collapse navbar-collapse justify-content-end pe-md-3" id="navbarNav">
          <ul class="navbar-nav gap-1">
            <li class="nav-item"><a class="nav-link active" href="index.html">${t.nav[0]}</a></li>
            <li class="nav-item"><a class="nav-link" href="index.html#about">${t.nav[1]}</a></li>
            <li class="nav-item"><a class="nav-link" href="index.html#services">${t.nav[2]}</a></li>
            <li class="nav-item"><a class="nav-link" href="index.html#portfolio">${t.nav[3]}</a></li>
            <li class="nav-item"><a class="nav-link" href="index.html#contact">${t.nav[4]}</a></li>
          </ul>
        </div>

        <!-- Language Button -->
        <div class="lang-switch">
          <button class="btn btn-lang mx-2" data-lang="${lang === 'ar' ? 'en' : 'ar'}">
            <i class="fa-solid fa-globe"></i>
            <span>${lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>
        </div>
      </div>
    </nav>
  `;

    return navbar;
}

export default renderNavbar;

