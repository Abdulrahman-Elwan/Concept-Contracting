// assets\js\componentes\portfolio.js

import portfolioData from "../data/portfolioData.js";

function renderPortfolio() {
    const lang = document.documentElement.lang || "en";
    const projects = portfolioData[lang] || portfolioData.en;

    const section = document.createElement("section");
    section.className = "section";
    section.id = "portfolio";

    section.innerHTML = `
    <div class="container">
      <div class="sectionTitle" data-aos="fade-up" data-aos-duration="1000">
        <h2>${lang === "ar" ? "معرض أعمالنا" : "Our Portfolio"}</h2>
        <p>${lang === "ar"
            ? "استكشف مشاريعنا المكتملة التي تعرض التميز في البناء والتصميم"
            : "Explore our completed projects showcasing excellence in construction and design"
        }</p>
      </div>

      <div class="portfolio-slider swiper" data-aos="fade-up" data-aos-delay="200">
        <div class="swiper-wrapper">
          ${projects
            .map(
                project => `
              <div class="swiper-slide">
                <div class="portfolio-card">
                  <img src="${project.image}" alt="${project.title}">
                  <div class="portfolio-info">
                    <h3>${project.title}</h3>
                    <p>${project.category}</p>
                  </div>
                </div>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="swiper-button-next"></div>
        <div class="swiper-button-prev"></div>
      </div>
    </div>
  `;

    // تهيئة الـ Swiper بعد إضافة العناصر
    setTimeout(() => {
        new Swiper(".portfolio-slider", {
            loop: true,
            spaceBetween: 30,
            slidesPerView: 1,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            },
        });
    }, 100);

    return section;
}

export default renderPortfolio;
