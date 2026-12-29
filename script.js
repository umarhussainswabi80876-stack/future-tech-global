const languageBtn = document.getElementById("languageBtn");
let currentLanguage = "en";

const translations = {
  customerName: ["Your Full Name", "آپ کا مکمل نام"],
  companyName: ["Company / Business Name", "کمپنی یا کاروبار کا نام"],
  customerPhone: ["Your WhatsApp Number", "آپ کا واٹس ایپ نمبر"],
  budget: ["Your Budget (e.g. PKR 5000)", "آپ کا بجٹ (مثلاً 5000 روپے)"],
  projectDetails: ["Describe your project (optional)", "اپنے پراجیکٹ کی تفصیل لکھیں"]
};

const services = [
  ["Select a Service", "سروس منتخب کریں"],
  ["Website Development", "ویب سائٹ ڈویلپمنٹ"],
  ["Software Development", "سافٹ ویئر ڈویلپمنٹ"],
  ["AI Development", "مصنوعی ذہانت"],
  ["Graphic Design", "گرافک ڈیزائن"],
  ["Video Editing", "ویڈیو ایڈیٹنگ"],
  ["Digital Marketing", "ڈیجیٹل مارکیٹنگ"],
  ["Other", "دیگر"]
];

languageBtn.addEventListener("click", function () {
  currentLanguage = currentLanguage === "en" ? "ur" : "en";
  const urdu = currentLanguage === "ur";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = urdu ? "rtl" : "ltr";
  document.body.dir = urdu ? "rtl" : "ltr";

  document.querySelectorAll("[data-en][data-ur]").forEach(el => {
    el.textContent = el.dataset[currentLanguage];
  });

  Object.keys(translations).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.placeholder = translations[id][urdu ? 1 : 0];
  });

  const service = document.getElementById("service");
  if (service) {
    [...service.options].forEach((option, i) => {
      if (services[i]) option.textContent = services[i][urdu ? 1 : 0];
    });
  }

  const note = document.querySelector(".order-note");
  if (note) {
    note.textContent = urdu
      ? "آپ کا آرڈر واٹس ایپ میں کھلے گا۔ آرڈر بھیجنے کے لیے Send دبائیں۔"
      : "Your WhatsApp app will open with your order details. You must press Send to submit your order.";
  }

  const orderButton = document.querySelector("#orderForm button");
  if (orderButton) {
    orderButton.textContent = urdu
      ? "واٹس ایپ پر آرڈر بھیجیں"
      : "Send Order on WhatsApp";
  }

  languageBtn.textContent = urdu ? "English" : "اردو";
});

document.getElementById("year").textContent = new Date().getFullYear();
