// assets\js\componentes\successPartners.js

import { successPartnersData } from "../data/successPartnersData.js";

export default function renderSuccessPartners() {
    const lang = document.documentElement.lang || 'en';

    const section = document.createElement('section');
    section.className = 'section';
    section.id = 'successPartners';
    section.innerHTML = `
    <div class="sectionTitle" data-aos="fade-up" data-aos-duration="1000">
        <h2>${lang === 'ar' ? 'شركاء النجاح' : 'Success Partners'}</h2>
    </div>
    <div class="slide_successPartners">
      <div class="swiper successPartnersSwiper">
        <div class="swiper-wrapper">
          ${successPartnersData.map(
        (partner) => `
              <div class="swiper-slide">
                <div class="partner-logo">
                  <img src="${partner.img}" alt="${partner.alt}">
                </div>
              </div>`
    ).join("")}
        </div>
      </div>
    </div>
  `;

    // ننتظر لحظة بسيطة بعد الإضافة علشان السويبر يشتغل بعد ما العنصر يدخل فعلاً في الـ DOM
    setTimeout(() => {
        new Swiper(".successPartnersSwiper", {
            slidesPerView: 5,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: { slidesPerView: 2, spaceBetween: 10 },
                576: { slidesPerView: 3, spaceBetween: 15 },
                768: { slidesPerView: 6, spaceBetween: 20 },
                992: { slidesPerView: 10, spaceBetween: 30 },
            },
        });
    }, 100);

    return section;
}

