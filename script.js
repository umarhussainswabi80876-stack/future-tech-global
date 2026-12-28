const languageBtn = document.getElementById('languageBtn');
let currentLanguage = 'en';
languageBtn.addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ur' : 'en';
  document.body.classList.toggle('urdu', currentLanguage === 'ur');
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.dataset[currentLanguage];
  });
  languageBtn.textContent = currentLanguage === 'en' ? 'اردو' : 'English';
});
document.getElementById('year').textContent = new Date().getFullYear();
