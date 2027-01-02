/* Hutsi & Freunde – Figuren an einer Stelle.
   Bild tauschen: image auf einen neuen Pfad setzen und imageWidth/imageHeight
   an die Datei anpassen. Ohne image erscheint weiterhin eine Platzhalter-Karte
   mit Initiale und Farbe. */
window.HUTSI_CHARACTERS = [
  {
    id: "hutsi",
    name: "Hutsi",
    role: "Teddy mit Headset",
    description: "Hutsi ist ein flauschiger Teddybär mit Headset und lila Hoodie. Auf dem Bauch leuchtet ein goldenes H. Er hört gut zu und nimmt seine Freunde mit in jedes Abenteuer.",
    image: "assets/figuren/hutsi.webp",
    imageAlt: "Hutsi, der Teddybär mit Headset und lila Hoodie mit leuchtendem H",
    imageWidth: 640,
    imageHeight: 640,
    initial: "H",
    color: "#7b5cff",
    glow: "#c4a6ff"
  },
  {
    id: "papa",
    name: "Papa",
    role: "Hutsis Papa-Bär",
    description: "Papa ist Hutsis Papa-Bär. Er trägt eine cremefarbene Strickjacke und hält eine Laterne. Er ist groß, warm und ruhig. Wenn es dunkel wird im Neonwald, leuchtet er den Freunden den Weg und passt auf.",
    image: "assets/figuren/papa.webp",
    imageAlt: "Papa, Hutsis Papa-Bär, in cremefarbener Strickjacke mit Laterne",
    imageWidth: 640,
    imageHeight: 640,
    initial: "P",
    color: "#c9843a",
    glow: "#f0c96a"
  },
  {
    id: "lumi",
    name: "Lumi",
    role: "Glühwürmchen",
    description: "Lumi ist ein kleines Glühwürmchen. Es leuchtet im Dunkeln, macht Mut und zeigt den Freunden den Weg nach Hause.",
    image: "assets/figuren/lumi.webp",
    imageAlt: "Lumi, das leuchtende Glühwürmchen",
    imageWidth: 640,
    imageHeight: 640,
    initial: "L",
    color: "#f0c96a",
    glow: "#ffe9a0"
  },
  {
    id: "bruno",
    name: "Bruno",
    role: "Bär",
    description: "Bruno ist ein großer, gemütlicher Bär mit grüner Weste und einem Honigtopf. Er teilt gern, bleibt freundlich und lässt niemanden allein.",
    image: "assets/figuren/bruno.webp",
    imageAlt: "Bruno, der Bär mit grüner Weste und Honigtopf",
    imageWidth: 640,
    imageHeight: 640,
    initial: "B",
    color: "#8a5a32",
    glow: "#e0b07a"
  },
  {
    id: "pip",
    name: "Pip",
    role: "Vogel",
    description: "Pip ist ein kleiner Vogel. Er zwitschert fröhlich, fliegt voraus und entdeckt immer etwas Neues im Neonwald.",
    image: "assets/figuren/pip.webp",
    imageAlt: "Pip, der kleine blaue Vogel mit ausgebreiteten Flügeln",
    imageWidth: 640,
    imageHeight: 640,
    initial: "P",
    color: "#3aa0d8",
    glow: "#7eefe0"
  },
  {
    id: "mila",
    name: "Mila",
    role: "Füchsin",
    description: "Mila ist eine große Füchsin mit dunkelrotbraunem Fell und grüner Werkweste. Sie baut, bastelt und hilft, wenn etwas kaputt ist.",
    image: "assets/figuren/mila.webp",
    imageAlt: "Mila, die Füchsin mit grüner Werkweste und Laterne",
    imageWidth: 640,
    imageHeight: 640,
    initial: "M",
    color: "#c45a32",
    glow: "#7dcea0"
  },
  {
    id: "fips",
    name: "Fips",
    role: "Fuchskind",
    description: "Fips ist ein kleines Fuchskind mit hell sandgelbem Fell und mintgrüner Zipfelmütze. Er staunt über die Natur und fragt gern nach.",
    image: "assets/figuren/fips.webp",
    imageAlt: "Fips, das Fuchskind mit mintgrüner Zipfelmütze und Blume",
    imageWidth: 640,
    imageHeight: 640,
    initial: "F",
    color: "#e0b15a",
    glow: "#9be7c4"
  },
  {
    id: "fizz",
    name: "Fizz",
    role: "Teen-Fuchs",
    description: "Fizz ist ein jugendlicher Sportfuchs mit kräftig orangem Fell und türkisem Schal. Er läuft, spielt und feuert die anderen an.",
    image: "assets/figuren/fizz.webp",
    imageAlt: "Fizz, der Teen-Fuchs mit türkisem Schal und Skateboard",
    imageWidth: 640,
    imageHeight: 640,
    initial: "F",
    color: "#ef7a2e",
    glow: "#7eefe0"
  },
  {
    id: "moddi",
    name: "Moddi",
    role: "Eule",
    description: "Moddi ist eine weise Eule. Sie wacht in der Nacht, hört gut zu und gibt ruhige, freundliche Ratschläge.",
    image: "assets/figuren/moddi.webp",
    imageAlt: "Moddi, die weise Eule, winkt freundlich",
    imageWidth: 640,
    imageHeight: 640,
    initial: "M",
    color: "#8b7355",
    glow: "#d4c4a8"
  },
  {
    id: "resi",
    name: "Resi",
    role: "Lebkuchen-Maus",
    description: "Resi ist eine Lebkuchen-Maus. Sie duftet süß, ist klein und mutig und macht anderen gern eine kleine Freude.",
    image: "assets/figuren/resi.webp",
    imageAlt: "Resi, die Lebkuchen-Maus mit rosa Schleife",
    imageWidth: 640,
    imageHeight: 640,
    initial: "R",
    color: "#c47a3a",
    glow: "#f3c6d8"
  },
  {
    id: "blip",
    name: "Blip",
    role: "Pixelgeist",
    description: "Blip ist ein freundlicher Pixelgeist. Er blinkt, kichert und mag kleine Rätsel, die man zusammen lösen kann.",
    image: "assets/figuren/blip.webp",
    imageAlt: "Blip, der freundliche lilafarbene Pixelgeist",
    imageWidth: 640,
    imageHeight: 640,
    initial: "B",
    color: "#9b7dff",
    glow: "#7eefe0"
  }
];
