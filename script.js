// =====================================
// FUTURE TECH GLOBAL
// Complete Language & Order System
// =====================================

const languageBtn = document.getElementById("languageBtn");
const orderForm = document.getElementById("orderForm");

let currentLanguage = "en";

// WhatsApp Business Number
const whatsappNumber = "923299052001";

// Form translations
const translations = {
  customerName: {
    en: "Your Full Name",
    ur: "آپ کا مکمل نام"
  },
  companyName: {
    en: "Company / Business Name",
    ur: "کمپنی یا کاروبار کا نام"
  },
  customerPhone: {
    en: "Your WhatsApp Number",
    ur: "آپ کا واٹس ایپ نمبر"
  },
  budget: {
    en: "Your Budget (e.g. PKR 5000)",
    ur: "آپ کا بجٹ (مثلاً 5000 روپے)"
  },
  projectDetails: {
    en: "Describe your project (optional)",
    ur: "اپنے پراجیکٹ کی تفصیل لکھیں"
  }
};

// Service translations
const serviceTranslations = {
  "": {
    en: "Select a Service",
    ur: "سروس منتخب کریں"
  },
  "Website Development": {
    en: "Website Development",
    ur: "ویب سائٹ ڈویلپمنٹ"
  },
  "Software Development": {
    en: "Software Development",
    ur: "سافٹ ویئر ڈویلپمنٹ"
  },
  "AI Development": {
    en: "AI Development",
    ur: "مصنوعی ذہانت"
  },
  "Graphic Design": {
    en: "Graphic Design",
    ur: "گرافک ڈیزائن"
  },
  "Video Editing": {
    en: "Video Editing",
    ur: "ویڈیو ایڈیٹنگ"
  },
  "Digital Marketing": {
    en: "Digital Marketing",
    ur: "ڈیجیٹل مارکیٹنگ"
  },
  "Other": {
    en: "Other",
    ur: "دیگر"
  }
};

// =====================================
// LANGUAGE CHANGE FUNCTION
// =====================================

function changeLanguage() {

  currentLanguage =
    currentLanguage === "en" ? "ur" : "en";

  const isUrdu = currentLanguage === "ur";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isUrdu ? "rtl" : "ltr";

  document.body.classList.toggle("urdu", isUrdu);

  // Translate website text
  document.querySelectorAll("[data-en][data-ur]").forEach(element => {

    element.textContent = element.dataset[currentLanguage];

  });

  // Translate form placeholders
  Object.keys(translations).forEach(id => {

    const element = document.getElementById(id);

    if (element) {
      element.placeholder =
        translations[id][currentLanguage];
    }

  });

  // Translate service dropdown
  const service = document.getElementById("service");

  if (service) {

    Array.from(service.options).forEach(option => {

      const translation = serviceTranslations[option.value];

      if (translation) {
        option.textContent =
          translation[currentLanguage];
      }

    });

  }

  // Translate email button
  const emailButton = document.querySelector(
    'a[href^="mailto:"]'
  );

  if (emailButton) {
    emailButton.textContent =
      isUrdu ? "ای میل کریں" : "Email Us";
  }

  // Translate WhatsApp contact button
  const whatsappButton = document.querySelector(
    'a[href*="wa.me/"]'
  );

  if (whatsappButton) {
    whatsappButton.textContent =
      isUrdu ? "واٹس ایپ کریں" : "WhatsApp Us";
  }

  // Translate order button
  const orderButton = document.querySelector(
    "#orderForm button[type='submit']"
  );

  if (orderButton) {
    orderButton.textContent =
      isUrdu
        ? "واٹس ایپ پر آرڈر بھیجیں"
        : "Send Order on WhatsApp";
  }

  // Translate order note
  const orderNote = document.querySelector(".order-note");

  if (orderNote) {
    orderNote.textContent =
      isUrdu
        ? "آپ کا آرڈر واٹس ایپ میں کھلے گا۔ آرڈر بھیجنے کے لیے Send دبائیں۔"
        : "Your WhatsApp app will open with your order details. You must press Send to submit your order.";
  }

  // Language button
  if (languageBtn) {
    languageBtn.textContent =
      isUrdu ? "English" : "اردو";
  }

}

// Language button click
if (languageBtn) {
  languageBtn.addEventListener("click", changeLanguage);
}

// =====================================
// CURRENT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =====================================
// WHATSAPP ORDER SYSTEM
// =====================================

if (orderForm) {

  orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
      document.getElementById("customerName").value.trim();

    const company =
      document.getElementById("companyName").value.trim();

    const phone =
      document.getElementById("customerPhone").value.trim();

    const service =
      document.getElementById("service").value;

    const budget =
      document.getElementById("budget").value.trim();

    const details =
      document.getElementById("projectDetails").value.trim();

    // Check required information
    if (!name || !phone || !service || !budget) {

      alert(
        currentLanguage === "ur"
          ? "براہ کرم تمام ضروری معلومات درج کریں۔"
          : "Please fill in all required fields."
      );

      return;
    }

    // Create order message
    const message =
      "NEW PROJECT ORDER - FUTURE TECH GLOBAL\n\n" +
      "Name: " + name + "\n" +
      "Company: " + company + "\n" +
      "Customer WhatsApp: " + phone + "\n" +
      "Service: " + service + "\n" +
      "Budget: " + budget + "\n" +
      "Project Details: " + details;

    // Create WhatsApp URL
    const whatsappURL =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

  });

}
