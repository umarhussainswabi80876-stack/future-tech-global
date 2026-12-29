const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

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
    ur: "اپنے پراجیکٹ کی تفصیل لکھیں (اختیاری)"
  }
};

function changeLanguage() {

  currentLanguage = currentLanguage === "en" ? "ur" : "en";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "ur" ? "rtl" : "ltr";

  document.body.classList.toggle(
    "urdu",
    currentLanguage === "ur"
  );

  document.querySelectorAll("[data-en][data-ur]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  Object.keys(translations).forEach(id => {
    const element = document.getElementById(id);

    if (element) {
      element.placeholder = translations[id][currentLanguage];
    }
  });

  const service = document.getElementById("service");

  if (service) {
    const options = service.options;

    const englishOptions = [
      "Select a Service",
      "Website Development",
      "Software Development",
      "AI Development",
      "Graphic Design",
      "Video Editing",
      "Digital Marketing",
      "Other"
    ];

    const urduOptions = [
      "سروس منتخب کریں",
      "ویب سائٹ ڈویلپمنٹ",
      "سافٹ ویئر ڈویلپمنٹ",
      "مصنوعی ذہانت",
      "گرافک ڈیزائن",
      "ویڈیو ایڈیٹنگ",
      "ڈیجیٹل مارکیٹنگ",
      "دیگر"
    ];

    for (let i = 0; i < options.length; i++) {
      options[i].textContent =
        currentLanguage === "ur"
          ? urduOptions[i]
          : englishOptions[i];
    }
  }

  const orderButton = document.querySelector(
    '#orderForm button[type="submit"]'
  );

  if (orderButton) {
    orderButton.textContent =
      currentLanguage === "ur"
        ? "واٹس ایپ پر آرڈر بھیجیں"
        : "Send Order on WhatsApp";
  }

  if (languageBtn) {
    languageBtn.textContent =
      currentLanguage === "ur" ? "English" : "اردو";
  }
}

if (languageBtn) {
  languageBtn.addEventListener("click", changeLanguage);
}

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
