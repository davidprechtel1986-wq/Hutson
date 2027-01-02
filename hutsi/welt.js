/* Hutsi-Welt: Menü, Figurenkarten und Bücher aus den gemeinsamen Daten. */
(function(){
  var menuBtn = document.querySelector(".menu-btn");
  var topBar = document.querySelector(".top");
  var menu = document.getElementById("weltMenu");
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

  function el(tag, className, text){
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var friendsRoot = document.getElementById("freundeListe");
  var characters = window.HUTSI_CHARACTERS || [];
  if (friendsRoot) {
    characters.forEach(function(ch){
      var item = el("li", "friend-card");
      item.setAttribute("data-character-id", ch.id);

      var visual;
      if (ch.image) {
        visual = document.createElement("img");
        visual.className = "friend-photo";
        visual.src = ch.image;
        visual.alt = ch.imageAlt || ch.name;
        visual.width = ch.imageWidth || 640;
        visual.height = ch.imageHeight || 640;
        visual.loading = "lazy";
        visual.decoding = "async";
        if (ch.glow) visual.style.setProperty("--ph-glow", ch.glow);
      } else {
        visual = el("div", "friend-placeholder");
        visual.setAttribute("aria-hidden", "true");
        visual.style.setProperty("--ph", ch.color || "#7b5cff");
        visual.style.setProperty("--ph-glow", ch.glow || "#c4a6ff");
        visual.appendChild(el("span", "friend-initial", ch.initial || (ch.name || "?").charAt(0)));
        visual.appendChild(el("span", "friend-ph-note", "Bild folgt"));
      }

      item.appendChild(visual);
      item.appendChild(el("p", "friend-role", ch.role || ""));
      item.appendChild(el("h3", "", ch.name));
      item.appendChild(el("p", "friend-text", ch.description || ""));
      friendsRoot.appendChild(item);
    });
  }

  var booksRoot = document.getElementById("buecherListe");
  var books = window.HUTSI_BOOKS || {};
  var order = window.HUTSI_BOOK_ORDER || Object.keys(books);
  var formatLabels = window.HUTSI_FORMAT_LABELS || {};
  var assetPrefix = "../";

  if (booksRoot) {
    order.forEach(function(id){
      var book = books[id];
      if (!book) return;
      var item = el("li", "book-card" + (book.featured ? " featured" : ""));
      item.setAttribute("data-book-id", id);

      var img = document.createElement("img");
      img.className = "book-cover";
      img.src = assetPrefix + book.cover;
      img.alt = book.coverAlt || book.title;
      img.width = book.coverWidth || 680;
      img.height = book.coverHeight || 880;
      img.loading = book.featured ? "eager" : "lazy";
      item.appendChild(img);

      var copy = el("div", "book-copy");
      if (book.kicker) copy.appendChild(el("p", "book-kicker", book.kicker));
      if (book.badge) copy.appendChild(el("p", "book-badge", book.badge));
      copy.appendChild(el("h3", "", book.title));
      copy.appendChild(el("p", "", book.description || ""));

      if (book.meta && book.meta.length) {
        var meta = el("ul", "book-meta");
        book.meta.forEach(function(entry){
          meta.appendChild(el("li", "", entry));
        });
        copy.appendChild(meta);
      }

      var formatsWrap = el("div", "book-formats");
      var formats = book.formats || {};
      Object.keys(formats).forEach(function(formatId){
        var format = formats[formatId] || {};
        var block = el("div", "book-format" + (formatId === "ebook" ? " ebook" : ""));
        block.setAttribute("data-format", formatId);
        var label = format.label || formatLabels[formatId] || formatId;
        if (formatId === "ebook") {
          block.appendChild(el("p", "format-badge", label));
        } else {
          block.appendChild(el("p", "format-label", label));
        }
        if (format.title) block.appendChild(el("p", "format-title", format.title));
        if (format.note) block.appendChild(el("p", "format-note", format.note));
        var price = el("p", "price", format.price || "");
        price.setAttribute("data-price", "");
        block.appendChild(price);
        var btn = document.createElement("button");
        btn.className = formatId === "ebook" ? "btn ghost book-buy book-buy-small" : "btn gold book-buy";
        btn.type = "button";
        btn.disabled = true;
        btn.setAttribute("aria-disabled", "true");
        btn.textContent = "Bald bei Amazon";
        block.appendChild(btn);
        formatsWrap.appendChild(block);
      });
      copy.appendChild(formatsWrap);
      item.appendChild(copy);
      booksRoot.appendChild(item);
    });

    if (typeof window.HUTSI_APPLY_BOOK_FORMATS === "function") {
      window.HUTSI_APPLY_BOOK_FORMATS(booksRoot);
    }
  }
})();
