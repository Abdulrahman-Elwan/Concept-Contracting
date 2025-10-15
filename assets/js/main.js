// assets\js\main.js

import renderNavbar from './componentes/navbar.js';
import renderBanner from './componentes/banner.js';
import renderAbout from './componentes/about.js';
import renderServices from './componentes/services.js';
import renderPortfolio from './componentes/portfolio.js';
import renderSuccessPartners from './componentes/successPartners.js';
import renderISO from './componentes/iso.js';
import renderContact from './componentes/contact.js';
import renderFooter from './componentes/footer.js';


function loadComponents() {
    const header = document.querySelector('.main-header');
    const banner = document.querySelector('#banner');
    const about = document.querySelector('#about');
    const services = document.querySelector('#services');
    const portfolio = document.querySelector('#portfolio');
    const successPartners = document.querySelector('#successPartners');
    const isoSection = document.querySelector('#iso-section');
    const contact = document.querySelector('#contact');
    const footer = document.querySelector('#footer');


    if (header) {
        header.innerHTML = '';
        header.appendChild(renderNavbar());
    }

    if (banner) {
        banner.innerHTML = '';
        banner.appendChild(renderBanner());
    }

    if (about) {
        about.innerHTML = '';
        about.appendChild(renderAbout());
    }

    if (services) {
        services.innerHTML = '';
        services.appendChild(renderServices());
    }

    if (portfolio) {
        portfolio.innerHTML = '';
        portfolio.appendChild(renderPortfolio());
    }

    if (successPartners) {
        successPartners.innerHTML = '';
        successPartners.appendChild(renderSuccessPartners());
    }

    if (isoSection) {
        isoSection.replaceWith(renderISO()); 
    }

    if (contact) {
        contact.replaceWith(renderContact());
    }

    if (footer) {
        footer.innerHTML = '';
        footer.appendChild(renderFooter());
    }

}

function setLanguage(lang) {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // إعادة تحميل كل المكونات اللي بتعتمد على اللغة
    loadComponents();
}

//  تحميل اللغة والمحتوى عند فتح الصفحة
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);

    // زرار التبديل بين اللغات
    document.addEventListener('click', (e) => {
        const langBtn = e.target.closest('[data-lang]');
        if (langBtn) {
            const newLang = langBtn.dataset.lang;
            setLanguage(newLang);
        }
    });

});
 

$(window).on('scroll' , ()=>{
    if(window.scrollY > 150){
        $('.main-header').css({
            cssText : `
                background: #0d556d;
            `
        },1000)
    }else{
        $('.main-header').css({
            cssText : `
                background: transparent;
            `
        },1000)
    }
})
