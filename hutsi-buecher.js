/* Hutsi-Bücher: Formate und Amazon-Links an einer Stelle.
   Jedes Buch hat Formate (paperback / ebook / hardcover) mit:
     price  – Anzeigepreis
     isbn   – optional
     url    – Amazon-Link; ISBN-Suche ist ok, solange ready false bleibt
     ready  – true erst mit echtem Produktlink, dann wird der Button aktiv
   Beispiel später:
     url: "https://www.amazon.de/dp/XXXXXXXXXX",
     ready: true
   Solange ready false ist, bleibt der Button „Bald bei Amazon“ und deaktiviert. */
window.HUTSI_BOOKS = {
  malbuch: {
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
        ready: false
      }
    }
  },
  raetselbuch: {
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
        ready: false
      }
    }
  },
  "abenteuer-band2": {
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
        ready: false
      }
    }
  },
  sammelband: {
    formats: {
      hardcover: {
        price: "29,99 €",
        isbn: "9798159905543",
        url: "https://www.amazon.de/s?k=9798159905543",
        ready: false
      }
    }
  }
};

(function(){
  var books = window.HUTSI_BOOKS || {};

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

  document.querySelectorAll("[data-book-id]").forEach(function(card){
    var id = card.getAttribute("data-book-id");
    var book = books[id] || {};
    var formats = book.formats || {};
    card.querySelectorAll("[data-format]").forEach(function(block){
      applyFormat(block, formats[block.getAttribute("data-format")]);
    });
  });
})();
