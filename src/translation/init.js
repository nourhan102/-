window.addEventListener("DOMContentLoaded", () => {
  const lang = localStorage.getItem("lang") || "ar";
  applyLanguage(lang);

  const toggle = document.getElementById("langToggle");

  if (toggle) {
    toggle.checked = lang === "en";

    toggle.addEventListener("change", () => {
      applyLanguage(toggle.checked ? "en" : "ar");
    });
  }
});

function swapLangImages() {
  const isEn = document.body.classList.contains('en');
  document.querySelectorAll('img[data-img-en]').forEach(img => {
    if (!img.dataset.imgAr) img.dataset.imgAr = img.getAttribute('src');
    img.src = isEn ? img.dataset.imgEn : img.dataset.imgAr;
  });
}

new MutationObserver(swapLangImages)
  .observe(document.body, { attributes: true, attributeFilter: ['class'] });

swapLangImages();