// assets\js\componentes\about.js

import aboutData from '../data/aboutData.js';
import infoData from '../data/infoData.js';

function renderAbout() {
    const lang = document.documentElement.lang || 'en';
    const data = aboutData[lang];

    const section = document.createElement('section');
    section.className = 'section';
    section.id = 'about';

    section.innerHTML = `
        <div class="container">
            <div class="sectionTitle">
                <h2>${data.title}</h2>
            </div>
            <div class="row align-items-center">
                <div class="col-md-6">
                    <div class="about-text">
                        <p>${data.paragraph}</p>
                        <div class="grid">
                            <div class="row">
                                <!-- Founded -->
                                <div class="col-md-4">
                                    <div class="aboutGrid">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="66" height="66"
                                            viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                            class="lucide lucide-calendar mb-3">
                                            <path d="M8 2v4"></path>
                                            <path d="M16 2v4"></path>
                                            <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                                            <path d="M3 10h18"></path>
                                        </svg>
                                        <span>${data.stats[0].value}</span>
                                        <h6>${data.stats[0].label}</h6>
                                    </div>
                                </div>

                                <!-- Projects -->
                                <div class="col-md-4">
                                    <a href="#portfolio">
                                        <div class="aboutGrid">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="66" height="66"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                                class="lucide lucide-building2 mb-3">
                                                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                                                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                                                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                                                <path d="M10 6h4"></path>
                                                <path d="M10 10h4"></path>
                                                <path d="M10 14h4"></path>
                                                <path d="M10 18h4"></path>
                                            </svg>
                                            <span>${data.stats[1].value}</span>
                                            <h6>${data.stats[1].label}</h6>
                                        </div>
                                    </a>
                                </div>

                                <!-- Location -->
                                <div class="col-md-4">
                                    <a href='${infoData.location_map}' target="_blank">
                                        <div class="aboutGrid">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="66" height="66"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                                class="lucide lucide-map-pin mb-3">
                                                <path
                                                    d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0">
                                                </path>
                                                <circle cx="12" cy="10" r="3"></circle>
                                            </svg>
                                            <span>${data.stats[2].value}</span>
                                            <h6>${data.stats[2].label}</h6>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-6">
                    <div class="image w-100 p-1 d-flex">
                        <img src="${data.image}" alt="${data.title}">
                    </div>
                </div>
            </div>
        </div>
    `;

    return section;
}

export default renderAbout;
