const pages = {
  title: document.getElementById("page-title"),
  menu: document.getElementById("page-menu"),
  gacha: document.getElementById("page-gacha"),
};

function showPage(name) {
  Object.values(pages).forEach(p => p.classList.add("hidden"));
  pages[name].classList.remove("hidden");
}
