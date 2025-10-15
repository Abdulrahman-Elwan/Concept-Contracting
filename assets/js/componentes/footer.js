// assets\js\componentes\footer.js

import infoData from "../data/infoData.js";

export default function renderFooter() {
    const lang = localStorage.getItem("lang") || "en";

    const footer = document.createElement("footer");
    footer.className = "footer bg-footer text-white";
    footer.id = "footer";

    footer.innerHTML = `
        <div class="container py-5">
            <div class="row gy-4">
                <!-- Company Info -->
                <div class="col-lg-4 col-md-6">
                    <h3 class="fw-bold mb-3">
                        ${
                            lang === "ar"
                                ? "كونسبت للمقاولات"
                                : "Concept Contracting"
                        }
                    </h3>
                    <p class="text-white-80 mb-4" data-lang-key="footerDesc">
                        ${
                            lang === "ar"
                                ? "نبني التميز من خلال الابتكار والجودة والتفاني في كل مشروع نقوم به."
                                : "Building excellence through innovation, quality, and dedication to every project we undertake."
                        }
                    </p>
                    <div class="d-flex flex-wrap gap-3">
                        <a href="${infoData.linkedIn}" class="social-icon" target="_blank"><i class="fab fa-linkedin"></i></a>
                        <a href="${infoData.instagram}" class="social-icon" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="${infoData.facebook}" class="social-icon" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="${infoData.snapChat}" class="social-icon" target="_blank"><i class="fab fa-snapchat-ghost"></i></a>
                        <a href="${infoData.tiktok}" class="social-icon" target="_blank"><i class="fab fa-tiktok"></i></a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div class="col-lg-2 col-md-6 footerDiv">
                    <h5 class="fw-bold mb-3">${lang === "ar" ? "روابط سريعة" : "Quick Links"}</h5>
                    <ul class="list-unstyled footer-links">
                        <li><a href="index.html">${lang === "ar" ? "الرئيسية" : "Home"}</a></li>
                        <li><a href="index.html#about">${lang === "ar" ? "من نحن" : "About"}</a></li>
                        <li><a href="index.html#services">${lang === "ar" ? "الخدمات" : "Services"}</a></li>
                        <li><a href="index.html#portfolio">${lang === "ar" ? "أعمالنا" : "Portfolio"}</a></li>
                        <li><a href="index.html#contact">${lang === "ar" ? "تواصل معنا" : "Contact"}</a></li>
                    </ul>
                </div>

                <!-- Our Services -->
                <div class="col-lg-3 col-md-6 footerDiv">
                    <h5 class="fw-bold mb-3">${lang === "ar" ? "خدماتنا" : "Our Services"}</h5>
                    <ul class="list-unstyled footer-links">
                        <li><a href="service-details.html?id=Execution">${lang === "ar" ? "التنفيذ" : "Execution"}</a></li>
                        <li><a href="service-details.html?id=Maintenance">${lang === "ar" ? "الصيانة" : "Maintenance"}</a></li>
                        <li><a href="service-details.html?id=Supply">${lang === "ar" ? "التوريد" : "Supply"}</a></li>
                        <li><a href="service-details.html?id=ProjectManagement">${lang === "ar" ? "إدارة المشاريع" : "Project Management"}</a></li>
                        <li><a href="service-details.html?id=TechnicalSupport">${lang === "ar" ? "الدعم الفني والتصميم" : "Technical Support & Design"}</a></li>
                    </ul>
                </div>

                <!-- Contact Info -->
                <div class="col-lg-3 col-md-6">
                    <h5 class="fw-bold mb-3">${lang === "ar" ? "معلومات التواصل" : "Contact Info"}</h5>
                    <ul class="list-unstyled footer-contact">
                        <li>
                            <i class="fas fa-map-marker-alt me-2"></i>
                            <a href="${infoData.location_map}" target="_blank">${infoData.llocation}</a>
                        </li>
                        <li class="mt-2">
                            <i class="fas fa-phone me-2"></i>
                            <a href="tel:${infoData.phone}">${infoData.phone}</a>
                        </li>
                        <li class="mt-2">
                            <i class="fas fa-envelope me-2"></i>
                            <a href="mailto:${infoData.email}">${infoData.email}</a>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Footer Bottom -->
            <div class="footer-bottom text-center pt-4 mt-4 border-top border-light-subtle">
                <small class="text-white-70">
                    ${
                        lang === "ar"
                            ? "© 2025 شركة كونسبت للمقاولات. جميع الحقوق محفوظة."
                            : "© 2025 Concept Contracting Company. All rights reserved."
                    }
                </small>
            </div>
        </div>
    `;

    return footer;
}

