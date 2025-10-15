// assets\js\componentes\banner.js

import BannerData from '../data/bannerData.js';
import infoData from '../data/infoData.js';
function renderBanner() {
    // تحديد اللغة من الوسم في HTML
    const lang = document.documentElement.lang || 'en';
    const banners = BannerData[lang] || BannerData.en;

    const carouselContainer = document.createElement('div');
    carouselContainer.id = 'carouselExampleCaptions';
    carouselContainer.className = 'carousel slide';
    carouselContainer.setAttribute('data-bs-ride', 'carousel');

    // إنشاء المحتوى الداخلي للسلايدر
    let carouselInner = document.createElement('div');
    carouselInner.className = 'carousel-inner';

    banners.forEach((banner, index) => {
        const item = document.createElement('div');
        item.className = `carousel-item ${index === 0 ? 'active' : ''}`;

        item.innerHTML = `
        <img src="${banner.image}" class="d-block w-100" alt="${banner.title}">
        <div class="carousel-caption">
            <h1>${banner.title}</h1>
            <p>${banner.paragraph}</p>
            <div class="social-media">
                <ul>
                    <li>
                        <a href="${infoData.linkedIn}">
                            <i class="fa-brands fa-linkedin-in"></i>
                        </a>
                    </li>
                    <li>
                        <a href="${infoData.instagram}">
                            <i class="fa-brands fa-instagram"></i>
                        </a>
                    </li>
                    <li>
                        <a href="${infoData.facebook}">
                            <i class="fa-brands fa-facebook-f"></i>
                        </a>
                    </li>
                    <li>
                        <a href="${infoData.snapChat}">
                            <i class="fa-brands fa-snapchat"></i>
                        </a>
                    </li>
                    <li>
                        <a href="${infoData.tiktok}">
                            <i class="fa-brands fa-tiktok"></i>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    `;

        carouselInner.appendChild(item);
    });

    // أزرار التنقل
    const controls = `
    <div class="carousel-controls">
      <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true">
          <i class="fa-solid fa-chevron-left"></i>
        </span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true">
          <i class="fa-solid fa-chevron-right"></i>
        </span>
      </button>
    </div>
  `;

    carouselContainer.appendChild(carouselInner);
    carouselContainer.insertAdjacentHTML('beforeend', controls);

    return carouselContainer;
}

export default renderBanner;
