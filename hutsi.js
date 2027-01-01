/* Hutsi-Familienseite: Menü und E-Mail-Kontakt aus config.js */
(function(){
  var S = window.SITE || {};
  var has = function(v){ return typeof v === "string" && v.trim() !== ""; };

  var menuBtn = document.querySelector(".menu-btn");
  var topBar = document.querySelector(".top");
  var menu = document.getElementById("hutsiMenu");
  if (menuBtn && topBar) {
    menuBtn.addEventListener("click", function(){
      var open = topBar.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Schließen" : "Menü";
    });
    if (menu) menu.addEventListener("click", function(e){
      if (!e.target.closest("a")) return;
      topBar.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menü";
    });
  }

  document.querySelectorAll(".mailto").forEach(function(a){
    if (!has(S.email)) { a.hidden = true; return; }
    a.href = "mailto:" + S.email + (a.dataset.subject ? "?subject=" + encodeURIComponent(a.dataset.subject) : "");
  });
})();
