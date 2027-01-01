/* Hutsi-Bücher: Amazon-Links an einer Stelle.
   Später hier den echten Produktlink eintragen, z. B.
     amazonUrl: "https://www.amazon.de/dp/XXXXXXXXXX"
   und amazonReady auf true setzen. Dann wird der Button aktiv
   und heißt „Bei Amazon ansehen“.
   Solange amazonReady false ist, bleibt der Button „Bald bei Amazon“
   und deaktiviert – auch wenn schon eine ISBN-Suche hinterlegt ist. */
window.HUTSI_BOOK_LINKS = {
  malbuch: {
    isbn: "9798159748065",
    amazonUrl: "https://www.amazon.de/s?k=9798159748065",
    amazonReady: false
  },
  "vorlese-malbuch": {
    isbn: "9798159757586",
    amazonUrl: "https://www.amazon.de/s?k=9798159757586",
    amazonReady: false
  },
  raetselbuch: {
    isbn: "",
    amazonUrl: "",
    amazonReady: false
  },
  "abenteuer-band1": {
    isbn: "",
    amazonUrl: "",
    amazonReady: false
  },
  "abenteuer-band2": {
    isbn: "",
    amazonUrl: "",
    amazonReady: false
  }
};

(function(){
  var links = window.HUTSI_BOOK_LINKS || {};
  document.querySelectorAll("[data-book-id]").forEach(function(card){
    var id = card.getAttribute("data-book-id");
    var info = links[id] || {};
    var btn = card.querySelector(".book-buy");
    if (!btn) return;
    var url = typeof info.amazonUrl === "string" ? info.amazonUrl.trim() : "";
    var ready = info.amazonReady === true && url !== "";
    if (ready) {
      var a = document.createElement("a");
      a.className = "btn gold book-buy";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Bei Amazon ansehen";
      btn.replaceWith(a);
    } else {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      btn.textContent = "Bald bei Amazon";
      if (url) btn.setAttribute("data-amazon-url", url);
      if (info.isbn) btn.setAttribute("data-isbn", info.isbn);
    }
  });
})();
