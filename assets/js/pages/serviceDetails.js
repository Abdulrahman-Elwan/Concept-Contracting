// assets\js\pages\serviceDetails.js

import servicesData from '../data/servicesData.js';
// تحديد اللغة المحفوظة مسبقًا
let currentLang = localStorage.getItem('lang') || 'en';
document.documentElement.lang = currentLang;

// دالة لجلب بارامتر من الـ URL
function getServiceId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// الدالة الأساسية لعرض التفاصيل
function renderServiceDetails(lang = currentLang) {
    const id = getServiceId();
    const service = (servicesData[lang] || servicesData.en).find(s => s.id === id);

    const section = document.querySelector('#serviceDetails');

    if (!service) {
        section.innerHTML = `<p>Service not found.</p>`;
        return;
    }
    const textAlignClass = lang === 'ar' ? 'text-end' : 'text-start';
    section.innerHTML = `
    <div class="service-header" data-aos="fade-down">
      <div class="serviceDetails-banner">
        <div class="container d-flex justify-content-start align-items-center">
          <div class= ${textAlignClass}>
            <h2>${service.title}</h2>
            <p>${service.description}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="container">
      <div id="serviceGallery" class="carousel slide" data-bs-ride="carousel" data-aos="fade-up">
        <div class="carousel-inner">
          ${service.gallery.map((img, index) => `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
              <img src="${img}" class="d-block w-100" alt="${service.alt}">
            </div>
          `).join('')}
        </div>
      </div>

      <div class="btn-slid d-flex align-items-center justify-content-center mb-3">
        <button class="carousel-control-prev" type="button" data-bs-target="#serviceGallery" data-bs-slide="prev">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#serviceGallery" data-bs-slide="next">
          <i class="fa-solid fa-angle-right"></i>
        </button>
      </div>

      <div class="service-article" data-aos="fade-up" data-aos-delay="300">
        ${service.article}
      </div>
    </div>
  `;
}

// تنفيذ عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // عرض الخدمة حسب اللغة المحفوظة
    renderServiceDetails();

    // عند تغيير اللغة داخل الصفحة
    document.body.addEventListener('click', async e => {
        const langBtn = e.target.closest('[data-lang]');
        if (langBtn) {
            const newLang = langBtn.dataset.lang;

            if (newLang !== currentLang) {
                currentLang = newLang;
                localStorage.setItem('lang', newLang);
                document.documentElement.lang = newLang;

                // تحميل ملف اللغة الجديد ديناميكياً
                renderServiceDetails(newLang);
                setTimeout(() => AOS.refresh(), 200);

            }
        }
    });


});

