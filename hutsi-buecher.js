/* Hutsi-Bücher: Katalog, Formate und Amazon-Links an einer Stelle.
   Die Bücherseite und die Hutsi-Welt (/hutsi/) lesen dieselben Daten.
   Anzeigenfelder (Titel, Cover, Text) und Formate hier pflegen.

   Jedes Buch hat Formate (paperback / ebook / hardcover) mit:
     price  – Anzeigepreis
     isbn   – optional
     url    – Amazon-Link; ISBN-Suche ist ok, solange ready false bleibt
     ready  – true erst mit echtem Produktlink, dann wird der Button aktiv
   Beispiel später:
     url: "https://www.amazon.de/dp/XXXXXXXXXX",
     ready: true
   Solange ready false ist, bleibt der Button „Bald bei Amazon“ und deaktiviert. */
window.HUTSI_FORMAT_LABELS = {
  paperback: "Taschenbuch",
  ebook: "Kindle-E-Book",
  hardcover: "Hardcover"
};

window.HUTSI_BOOK_ORDER = [
  "sammelband",
  "malbuch",
  "vorlese-malbuch",
  "raetselbuch",
  "abenteuer-band1",
  "abenteuer-band2"
];

window.HUTSI_BOOKS = {
  sammelband: {
    title: "Hutsis Abenteuer – Sammelband (Hardcover)",
    description: "Band 1 und Band 2 in einem gebundenen Buch, plus 8 Ausmalbilder.",
    cover: "assets/hutsi/hutsi-buch-sammelband-hardcover.jpg",
    coverAlt: "Cover: Hutsis Abenteuer – Sammelband (Hardcover), Band 1 und 2",
    coverWidth: 510,
    coverHeight: 676,
    badge: "In Prüfung bei Amazon – bald erhältlich",
    kicker: "Geschenk-Tipp",
    featured: true,
    meta: ["3–7 Jahre", "84 Seiten", "ISBN 9798159905543"],
    formats: {
      hardcover: {
        price: "29,99 €",
        isbn: "9798159905543",
        url: "https://www.amazon.de/s?k=9798159905543",
        ready: false
      }
    }
  },
  malbuch: {
    title: "Hutsi & Freunde – Das große Malbuch",
    description: "30 Ausmalbilder für Kinder ab 3 Jahren. Hutsi und seine Freunde warten darauf, bunt zu werden.",
    cover: "assets/hutsi/hutsi-buch-malbuch.jpg",
    coverAlt: "Cover: Hutsi & Freunde – Das große Malbuch",
    coverWidth: 681,
    coverHeight: 880,
    badge: "In Prüfung bei Amazon – bald erhältlich",
    meta: ["Ab 3 Jahren", "68 Seiten", "ISBN 9798159748065"],
    formats: {
      paperback: {
        price: "9,99 €",
        isbn: "9798159748065",
        url: "https://www.amazon.de/s?k=9798159748065",
        ready: false
      }
    }
  },
  "vorlese-malbuch": {
    title: "Hutsi & Freunde – Vorlese-Malbuch: Hutsi und das verlorene Sternenlicht",
    description: "Eine Gute-Nacht-Geschichte in 20 Kapiteln zum Vorlesen und Ausmalen.",
    cover: "assets/hutsi/hutsi-buch-vorlese-malbuch.jpg",
    coverAlt: "Cover: Hutsi & Freunde – Vorlese-Malbuch: Hutsi und das verlorene Sternenlicht",
    coverWidth: 679,
    coverHeight: 880,
    badge: "Bald erhältlich",
    meta: ["3–7 Jahre", "46 Seiten", "ISBN 9798159757586"],
    formats: {
      paperback: {
        price: "9,99 €",
        isbn: "9798159757586",
        url: "https://www.amazon.de/s?k=9798159757586",
        ready: false
      },
      ebook: {
        price: "3,99 €",
        isbn: "",
        url: "",
        ready: false,
        title: "Hutsi und das verlorene Sternenlicht – Eine Gute-Nacht-Geschichte zum Vorlesen",
        note: "Kindle, auch in Kindle Unlimited"
      }
    }
  },
  raetselbuch: {
    title: "Hutsi & Freunde – Das große Rätsel- und Malbuch",
    description: "41 Rätsel – Labyrinthe, Suchbilder, Punkt-zu-Punkt und Wortsuche – plus 10 Ausmalbilder.",
    cover: "assets/hutsi/hutsi-buch-raetselbuch.jpg",
    coverAlt: "Cover: Hutsi & Freunde – Das große Rätsel- und Malbuch",
    coverWidth: 680,
    coverHeight: 880,
    badge: "Demnächst",
    meta: ["Ab 4 Jahren", "62 Seiten"],
    formats: {
      paperback: {
        price: "9,99 €",
        isbn: "",
        url: "",
        ready: false
      }
    }
  },
  "abenteuer-band1": {
    title: "Hutsis Abenteuer – Band 1: Das große Abenteuer im Neonwald",
    description: "Ein farbiges Bilderbuch zum Vorlesen. Hutsi und seine Freunde erleben ihr großes Abenteuer im Neonwald.",
    cover: "assets/hutsi/hutsi-buch-abenteuer-band1.jpg",
    coverAlt: "Cover: Hutsis Abenteuer – Band 1: Das große Abenteuer im Neonwald",
    coverWidth: 678,
    coverHeight: 680,
    badge: "Demnächst",
    meta: ["3–7 Jahre", "34 Seiten"],
    formats: {
      paperback: {
        price: "14,99 €",
        isbn: "",
        url: "",
        ready: false
      },
      ebook: {
        price: "4,99 €",
        isbn: "",
        url: "",
        ready: false,
        note: "Kindle Unlimited"
      }
    }
  },
  "abenteuer-band2": {
    title: "Hutsis Abenteuer – Band 2: Das Abenteuer am Glitzerfluss",
    description: "Ein farbiges Winter-Bilderbuch zum Vorlesen. Hutsi und seine Freunde folgen dem Glitzerfluss.",
    cover: "assets/hutsi/hutsi-buch-abenteuer-band2.jpg",
    coverAlt: "Cover: Hutsis Abenteuer – Band 2: Das Abenteuer am Glitzerfluss",
    coverWidth: 678,
    coverHeight: 680,
    badge: "Demnächst",
    meta: ["3–7 Jahre", "34 Seiten"],
    formats: {
      paperback: {
        price: "14,99 €",
        isbn: "",
        url: "",
        ready: false
      },
      ebook: {
        price: "4,99 €",
        isbn: "",
        url: "",
        ready: false,
        note: "Demnächst"
      }
    }
  }
};

window.HUTSI_APPLY_BOOK_FORMATS = function(root){
  var books = window.HUTSI_BOOKS || {};
  var scope = root || document;

  function applyFormat(block, format){
    if (!block || !format) return;
    var priceEl = block.querySelector("[data-price]");
    if (priceEl && format.price) priceEl.textContent = format.price;
    var btn = block.querySelector(".book-buy");
    if (!btn) return;
    var url = typeof format.url === "string" ? format.url.trim() : "";
    var ready = format.ready === true && url !== "";
    if (ready) {
      var a = document.createElement("a");
      a.className = btn.className;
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
      if (format.isbn) btn.setAttribute("data-isbn", format.isbn);
    }
  }

  scope.querySelectorAll("[data-book-id]").forEach(function(card){
    var id = card.getAttribute("data-book-id");
    var book = books[id] || {};
    var formats = book.formats || {};
    card.querySelectorAll("[data-format]").forEach(function(block){
      applyFormat(block, formats[block.getAttribute("data-format")]);
    });
  });
};

(function(){
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function(){
      window.HUTSI_APPLY_BOOK_FORMATS(document);
    });
  } else {
    window.HUTSI_APPLY_BOOK_FORMATS(document);
  }
})();
