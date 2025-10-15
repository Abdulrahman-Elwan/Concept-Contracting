// assets\js\componentes\contact.js

import infoData from "../data/infoData.js";
export default function renderContact() {
    const lang = document.documentElement.lang || "en";

    const contactSection = document.createElement("section");
    contactSection.id = "contact";
    contactSection.className = "section py-5 bg-white";

    contactSection.innerHTML = `
    <div class="container">
      <div class="text-center mb-5">
        <h2 class="fw-bold mb-3">${lang === "ar" ? "تواصل معنا" : "Contact Us"}</h2>
        <p class="text-muted fs-5">
          ${lang === "ar"
            ? "تواصل معنا لمناقشة مشروعك القادم"
            : "Get in touch with us to discuss your next project"}
        </p>
      </div>

      <div class="row g-5">
        <!-- Left Side - Form -->
        <div class="col-lg-6">
          <div class="p-4 rounded-4 shadow-sm">
            <h3 class="fw-bold mb-4">${lang === "ar" ? "أرسل لنا رسالة" : "Send us a Message"}</h3>
            <form id="contactForm" dir="${lang === "ar" ? "rtl" : "ltr"}">
              <div class="mb-3">
                <label for="name" class="form-label fw-semibold">${lang === "ar" ? "الاسم" : "Name"}</label>
                <input type="text" id="name" class="form-control py-2" placeholder="${lang === "ar" ? "أدخل اسمك" : "John Doe"}" required>
              </div>
              <div class="mb-3">
                <label for="jobTitle" class="form-label fw-semibold">${lang === "ar" ? "المسمى الوظيفي" : "Job Title"}</label>
                <input type="text" id="jobTitle" class="form-control py-2" placeholder="${lang === "ar" ? "مدير مشروع" : "Project Manager"}" required>
              </div>
              <div class="mb-3">
                <label for="email" class="form-label fw-semibold">${lang === "ar" ? "البريد الإلكتروني" : "Email"}</label>
                <input type="email" id="email" class="form-control py-2" placeholder="${lang === "ar" ? "example@email.com" : "john@example.com"}" required>
              </div>
              <div class="mb-3">
                <label for="brandName" class="form-label fw-semibold">${lang === "ar" ? "اسم العلامة التجارية" : "Brand Name"}</label>
                <input type="text" id="brandName" class="form-control py-2" placeholder="${lang === "ar" ? "اسم شركتك" : "Your Brand"}">
              </div>
              <div class="mb-3">
                <label for="phone" class="form-label fw-semibold">${lang === "ar" ? "رقم الهاتف" : "Phone Number"}</label>
                <input type="tel" id="phone" class="form-control py-2" placeholder="${lang === "ar" ? "+966 50 123 4567" : "+971 50 123 4567"}" required>
              </div>
              <div class="mb-3">
                <label for="message" class="form-label fw-semibold">${lang === "ar" ? "الرسالة" : "Message"}</label>
                <textarea id="message" class="form-control" rows="5" placeholder="${lang === "ar" ? "أخبرنا عن مشروعك..." : "Tell us about your project..."}" required></textarea>
              </div>

              <button type="submit" class="btn w-100 text-white fw-semibold py-3 shadow-sm" style="background:#0d556d;">
                ${lang === "ar" ? "إرسال الرسالة" : "Send Message"}
                <i class="ms-2 bi bi-send"></i>
              </button>
            </form>
          </div>
        </div>

        <!-- Right Side - Info -->
        <div class="col-lg-6" dir="${lang === "ar" ? "rtl" : "ltr"}">
          <h3 class="fw-bold mb-3" style="color:#0d556d;">${lang === "ar" ? "تواصل معنا" : "Get in Touch"}</h3>
          <p class="text-muted mb-4">
            ${lang === "ar"
            ? "نحن هنا للإجابة على أسئلتك ومناقشة كيفية تحويل رؤيتك الإنشائية إلى واقع."
            : "We're here to answer your questions and discuss how we can bring your construction vision to life."}
          </p>

          <!-- Address -->
          <div class="d-flex align-items-start gap-3 p-4 mb-3 bg-light rounded-3 shadow-sm">
            <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style="width:50px;height:50px;background:#0d556d;">
              <i class="fa-solid fa-location-dot text-white fs-5"></i>
            </div>
            <div>
              <h5 class="fw-semibold mb-1">${lang === "ar" ? "موقعنا" : "Our Location"}</h5>
              <a href="${infoData.location_map}" target="_blank" class="text-muted text-decoration-none">
                ${infoData.llocation}<br>${lang === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia"}
              </a>
            </div>
          </div>

          <!-- Phone -->
          <div class="d-flex align-items-start gap-3 p-4 mb-3 bg-light rounded-3 shadow-sm">
            <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style="width:50px;height:50px;background:#0d556d;">
              <i class="fa-solid fa-phone text-white fs-5"></i>
            </div>
            <div>
              <h5 class="fw-semibold mb-1">${lang === "ar" ? "رقم الهاتف" : "Phone Number"}</h5>
              <a href="tel:${infoData.phone}" class="text-muted text-decoration-none">${infoData.phone}</a>
            </div>
          </div>

          <!-- Email -->
          <div class="d-flex align-items-start gap-3 p-4 mb-3 bg-light rounded-3 shadow-sm">
            <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style="width:50px;height:50px;background:#0d556d;">
              <i class="fa-solid fa-envelope text-white fs-5"></i>
            </div>
            <div>
              <h5 class="fw-semibold mb-1">${lang === "ar" ? "البريد الإلكتروني" : "Email"}</h5>
              <a href="mailto:${infoData.email}" class="text-muted text-decoration-none">${infoData.email}</a>
            </div>
          </div>

          <!-- Business Hours -->
          <div class="p-4 rounded-3 text-white" style="background:linear-gradient(to right,#0d556d,#1a7a99);">
            <h5 class="fw-bold mb-2">${lang === "ar" ? "ساعات العمل" : "Business Hours"}</h5>
            <p class="mb-0 text-white shadow-none">${infoData.businessHours}</p>
          </div>
        </div>
      </div>
    </div>
  `;

    // Validation + EmailJS
    setTimeout(() => {
        const form = document.getElementById("contactForm");
        if (!form) return;

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = form.querySelector("#name").value.trim();
            const jobTitle = form.querySelector("#jobTitle").value.trim();
            const email = form.querySelector("#email").value.trim();
            const phone = form.querySelector("#phone").value.trim();
            const message = form.querySelector("#message").value.trim();

            if (!name || !jobTitle || !email || !phone || !message) {
                alert(lang === "ar" ? "يرجى تعبئة جميع الحقول المطلوبة." : "Please fill in all required fields.");
                return;
            }

            // إرسال البيانات إلى EmailJS
            emailjs.send("service_wtu3yys", "template_2ovybtq", {
                name,
                jobTitle,
                email,
                phone,
                brandName: form.querySelector("#brandName").value.trim(),
                message,
                time: new Date().toLocaleString(),
            })
            .then(() => {
                alert(lang === "ar"
                    ? "تم إرسال الرسالة بنجاح! سيتم التواصل معك قريبًا."
                    : "Message sent successfully! We will contact you soon."
                );
                form.reset();
            })
            .catch((error) => {
                console.error("Email send failed:", error);
                alert(lang === "ar"
                    ? "حدث خطأ أثناء الإرسال. حاول مرة أخرى لاحقًا."
                    : "An error occurred. Please try again later."
                );
            });
        });
    }, 500);

    return contactSection;
}