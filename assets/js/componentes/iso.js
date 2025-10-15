// assets/js/componentes/iso.js

const isoData = {
    en: {
        isoTitle: "ISO Certificate",
        downloadBtn: "Download Certificate",
        isoDesc:
            "Our contracting and finishing services comply with international standards:",
        iso1: "<strong>ISO 17100:2015</strong> for Translation Services",
        iso2: "<strong>ISO 9001:2015</strong> for Quality Management System",
        iso3: "<strong>ISO 14001:2015</strong> for Environmental Management System",
    },

    ar: {
        isoTitle: "شهادات الأيزو",
        downloadBtn: "تحميل الشهادة",
        isoDesc: "تتوافق خدماتنا في المقاولات والتشطيبات مع المعايير الدولية:",
        iso1: "<strong>ISO 17100:2015</strong> لخدمات الترجمة",
        iso2: "<strong>ISO 9001:2015</strong> لنظام إدارة الجودة",
        iso3: "<strong>ISO 14001:2015</strong> لنظام الإدارة البيئية",
    },
};

export default function renderISO() {
    const lang = document.documentElement.lang || "en";
    const t = isoData[lang];

    const section = document.createElement("section");
    section.id = "iso-section";
    section.className = "py-5 bg-primary text-white";

    section.innerHTML = `
        <div class="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-4">
            <div class="col-md-6">
                <div class="text-center d-flex flex-column justify-content-center">
                    <h2 class="fw-bold mb-3">${t.isoTitle}</h2>
                    <a href="assets/image/certificate.pdf" target="_blank"
                        class="btn btn-light px-4 py-2 rounded-pill fw-semibold w-50 mx-auto">
                        ${t.downloadBtn}
                    </a>
                </div>
            </div>
            <div class="col-md-6">
                <div class="text-center text-md-start ${lang === 'ar' ? 'text-md-end' : ''}">
                    <p class="fs-5 mb-3 text-white">${t.isoDesc}</p>
                    <ul class="list-unstyled m-0 text-white">
                        <li>${t.iso1}</li>
                        <li>${t.iso2}</li>
                        <li>${t.iso3}</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

    return section;
}
