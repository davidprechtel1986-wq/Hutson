/* Hutsi-Bestellung: Formular prüft die Angaben und öffnet eine vorausgefüllte E-Mail. */
(function(){
  var S = window.SITE || {};
  var form = document.getElementById("orderForm");
  if (!form) return;

  var shipBox = document.getElementById("shipBox");
  var errorBox = document.getElementById("formError");
  var PRODUCTS = {
    digital: {
      label: "Digitales Set: Hutsi und [Name]",
      price: "4,99 €",
      detail: "Persönliche Hörgeschichte (MP3, ca. 10 Minuten), Malbuch-PDF und Vorlese-PDF"
    },
    cd: {
      label: "CD-Set: persönliche CD und gedrucktes Malbuch",
      price: "12,99 € inkl. Versand innerhalb Deutschlands",
      detail: "Persönliche CD und gedrucktes Malbuch"
    }
  };
  var DRAWING = { maedchen: "Mädchen", junge: "Junge", neutral: "neutral" };

  function has(v){ return typeof v === "string" && v.trim() !== ""; }
  function val(id){ var el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function selected(name){
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function showError(msg){
    errorBox.hidden = !msg;
    errorBox.textContent = msg || "";
  }
  function syncShip(){
    var isCd = selected("product") === "cd";
    var digitalBox = document.getElementById("digitalConsentBox");
    var digitalConsent = document.getElementById("digitalConsent");
    shipBox.hidden = !isCd;
    ["street","zip","city"].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.required = isCd;
    });
    if (digitalBox) digitalBox.hidden = isCd;
    if (digitalConsent) {
      digitalConsent.required = !isCd;
      if (isCd) digitalConsent.checked = false;
    }
  }

  form.querySelectorAll('input[name="product"]').forEach(function(r){
    r.addEventListener("change", syncShip);
  });
  syncShip();

  var preset = /[?&]produkt=([^&#]*)/.exec(location.search);
  if (preset) {
    var want = decodeURIComponent(preset[1]);
    var radio = form.querySelector('input[name="product"][value="' + want + '"]');
    if (radio) { radio.checked = true; syncShip(); }
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    showError("");
    var productKey = selected("product") || "digital";
    var product = PRODUCTS[productKey] || PRODUCTS.digital;
    var child = val("childName");
    var parent = val("parentName");
    var email = val("parentEmail");
    var age = val("childAge");
    var drawing = DRAWING[selected("drawing")] || "neutral";
    var message = val("message");
    var agree = document.getElementById("agree");
    var digitalConsent = document.getElementById("digitalConsent");

    if (!child) { showError("Bitte den Vornamen des Kindes eintragen."); document.getElementById("childName").focus(); return; }
    if (!parent) { showError("Bitte den Namen eines Elternteils eintragen."); document.getElementById("parentName").focus(); return; }
    if (!email || email.indexOf("@") < 1) { showError("Bitte eine gültige E-Mail-Adresse eintragen."); document.getElementById("parentEmail").focus(); return; }
    if (productKey === "cd") {
      if (!val("street") || !val("zip") || !val("city")) {
        showError("Für das CD-Set brauchen wir die Lieferadresse.");
        document.getElementById("street").focus();
        return;
      }
    }
    if (!agree.checked) { showError("Bitte den rechtlichen Hinweisen zustimmen."); agree.focus(); return; }
    if (productKey !== "cd" && (!digitalConsent || !digitalConsent.checked)) {
      showError("Bitte der sofortigen Bereitstellung der digitalen Inhalte zustimmen.");
      if (digitalConsent) digitalConsent.focus();
      return;
    }
    if (!has(S.email)) { showError("Die Kontaktadresse fehlt gerade. Bitte später erneut versuchen."); return; }

    var subject = "Hutsi-Bestellung: " + product.label.replace("[Name]", child);
    var lines = [
      "Hallo Papa David,",
      "",
      "ich möchte ein persönliches Hutsi-Set bestellen.",
      "",
      "Produkt: " + product.label.replace("[Name]", child),
      "Inhalt: " + product.detail,
      "Preis: " + product.price,
      "Vorname des Kindes: " + child,
      "Alter: " + (age || "-"),
      "Zeichnungen: " + drawing,
      "Name Elternteil: " + parent,
      "E-Mail: " + email
    ];
    if (productKey === "cd") {
      lines.push("Lieferadresse:");
      lines.push(val("street"));
      lines.push(val("zip") + " " + val("city"));
      lines.push("Deutschland");
    }
    if (message) {
      lines.push("");
      lines.push("Nachricht:");
      lines.push(message);
    }
    lines.push("");
    lines.push("Ich habe AGB, Widerrufsbelehrung und Datenschutz gelesen und stimme zu.");
    if (productKey !== "cd") {
      lines.push("Ich stimme ausdrücklich zu, dass mit der Bereitstellung der digitalen Inhalte vor Ablauf der Widerrufsfrist begonnen wird. Mir ist bekannt, dass ich dadurch mit Beginn der Bereitstellung mein Widerrufsrecht verliere.");
    }
    lines.push("");
    lines.push("Viele Grüße");
    lines.push(parent);

    location.href = "mailto:" + S.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  });
})();
