var SETTINGS = {
  // رقم الواتساب بالصيغة الدولية، بدون + وبدون مسافات
  whatsapp: "201000000000",

  defaultMessage: "السلام عليكم زياد، عندي مشروع صفحة ويب وعايز أعرف التفاصيل",

  // لينكات الأعمال اللي بتفتح من قسم "أعمال مختارة"
  works: {
    takyif: "https://takyif-center-landing.pages.dev/",
    cafe: "https://cafe-1952-smouha.pages.dev/",
    self: "https://ziad-elsayad.pages.dev/"
  }
};

/* لينكات الأعمال */
document.querySelectorAll("[data-work]").forEach(function (link) {
  var key = link.getAttribute("data-work");
  var url = SETTINGS.works[key];
  if (url) {
    link.setAttribute("href", url);
  } else {
    link.removeAttribute("target");
  }
});

/* لينك الواتساب */
document.querySelectorAll("[data-wa]").forEach(function (el) {
  var message = el.getAttribute("data-wa") || SETTINGS.defaultMessage;
  el.setAttribute("href",
    "https://wa.me/" + SETTINGS.whatsapp + "?text=" + encodeURIComponent(message));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

/* سنة الفوتر */
var yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
