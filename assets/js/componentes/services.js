// assets\js\componentes\services.js

import servicesData from '../data/servicesData.js';
function renderServices() {
    const lang = document.documentElement.lang || 'en';
    const data = servicesData[lang] || servicesData.en;

    const section = document.createElement('section');
    section.className = 'section';
    section.id = 'services';

    section.innerHTML = `
        <div class="container">
            <div class="sectionTitle" data-aos="fade-up" data-aos-duration="1000">
                <h2>${lang === 'ar' ? 'خدماتنا' : 'Our Services'}</h2>
                <p>${lang === 'ar'
                    ? 'حلول مقاولات متكاملة لتلبية احتياجاتك المختلفة'
                    : 'Comprehensive construction solutions tailored to meet your unique needs'}</p>
            </div>
            <div class="services-grid">
                ${data.map(service => `
                    <div class="service-card" data-aos="fade-up" data-aos-delay="200">
                        <div class="icon">
                            <img src="${service.image}" alt="${service.alt}">
                        </div>
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                        <a href="${service.link}" class="btn-read">
                            ${lang === 'ar' ? 'المزيد' : 'Read More'}
                        </a>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    return section;
}

export default renderServices;
