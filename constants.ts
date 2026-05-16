// ─── FARBEN ───────────────────────────────────────────────────────────────────
export const COLORS = {
  brand: "#6F7F62",
  brandDark: "#4A5E40",
  brandLight: "rgba(111,127,98,0.12)",
  sand: "#F7F6F0",
  white: "#FFFFFF",
  text: "#1a1a1a",
  textMuted: "#888888",
  textLight: "#AAAAAA",
  border: "rgba(111,127,98,0.18)",
  gold: "#FFD166",
  error: "#CC0000",
  errorBg: "#FFF0F0",
};

// ─── ZUTATEN ─────────────────────────────────────────────────────────────────
export const ZUTATEN_KATEGORIEN = [
  {
    name: "Gemüse & Salat",
    emoji: "🥦",
    items: ["Zucchini","Brokkoli","Paprika","Karotte","Spinat","Tomate","Zwiebel","Knoblauch","Kartoffel","Süßkartoffel","Kürbis","Champignons","Lauch","Aubergine"],
  },
  {
    name: "Proteine",
    emoji: "🥩",
    items: ["Hühnerbrust","Hackfleisch","Lachs","Thunfisch (Dose)","Eier","Tofu","Linsen","Kichererbsen","Weißbohnen","Garnelen","Speck"],
  },
  {
    name: "Kohlenhydrate",
    emoji: "🍝",
    items: ["Pasta","Reis","Quinoa","Haferflocken","Brot","Tortilla","Polenta","Couscous","Gnocchi"],
  },
  {
    name: "Milchprodukte",
    emoji: "🧀",
    items: ["Butter","Sahne","Milch","Parmesan","Feta","Mozzarella","Joghurt","Quark","Frischkäse"],
  },
  {
    name: "Basics & Saucen",
    emoji: "🫙",
    items: ["Olivenöl","Sojasoße","Tomaten (Dose)","Kokosmilch","Gemüsebrühe","Zitrone","Limette","Senf","Essig"],
  },
  {
    name: "Gewürze & Kräuter",
    emoji: "🌿",
    items: ["Salz","Pfeffer","Paprikapulver","Kreuzkümmel","Curry","Zimt","Chili","Oregano","Basilikum","Petersilie","Rosmarin","Thymian","Ingwer"],
  },
];

// ─── REZEPTE ──────────────────────────────────────────────────────────────────
export const REZEPTE = [
  {
    id: 1, title: "Pasta Pomodoro", emoji: "🍝",
    kat: "Vegetarisch", katColor: "#5A7A50",
    time: "20 Min", kcal: 480, schwierigkeit: "Leicht",
    required: ["Pasta","Tomaten (Dose)","Knoblauch","Zwiebel"],
    optional: ["Basilikum","Parmesan","Chili","Olivenöl"],
    desc: "Der Klassiker — mit Stefans Trick für die perfekte Tomatensoße.",
    schritte: [
      "Zwiebel und Knoblauch fein hacken, in Olivenöl glasig dünsten.",
      "Tomaten dazugeben, 15 Min köcheln lassen.",
      "Salzen, pfeffern, Basilikum rein — Pasta al dente kochen.",
      "Soße mit Pasta vermengen, Parmesan drüber.",
    ],
    zutaten_liste: ["400g Pasta","1 Dose Tomaten","2 Knoblauchzehen","1 Zwiebel","Olivenöl","Basilikum","Parmesan"],
  },
  {
    id: 2, title: "Gebratener Reis mit Ei", emoji: "🍳",
    kat: "Schnell", katColor: "#8A7A1D",
    time: "15 Min", kcal: 420, schwierigkeit: "Sehr leicht",
    required: ["Reis","Eier","Sojasoße"],
    optional: ["Karotte","Lauch","Knoblauch","Ingwer","Chili"],
    desc: "Resteverwertung auf Profi-Niveau — besser als vom Takeaway.",
    schritte: [
      "Gekochten Reis in heißer Pfanne mit Öl knusprig anbraten.",
      "Eier verquirlen, in die Mitte geben und scrambled machen.",
      "Mit Reis vermengen, Sojasoße drüber.",
      "Frühlingszwiebeln und Sesam als Topping.",
    ],
    zutaten_liste: ["300g Reis (gekocht)","2 Eier","2 EL Sojasoße","Öl","Frühlingszwiebeln optional"],
  },
  {
    id: 3, title: "Zucchini-Frittata", emoji: "🥚",
    kat: "Vegetarisch", katColor: "#5A7A50",
    time: "25 Min", kcal: 310, schwierigkeit: "Leicht",
    required: ["Zucchini","Eier","Zwiebel"],
    optional: ["Feta","Parmesan","Tomate","Knoblauch","Basilikum","Petersilie"],
    desc: "Italienisches Omelette — perfekt für ein schnelles Abendessen.",
    schritte: [
      "Zucchini und Zwiebel in Scheiben schneiden, anbraten.",
      "6 Eier verquirlen, salzen, pfeffern, Kräuter rein.",
      "Eimasse über Gemüse gießen, bei mittlerer Hitze stocken lassen.",
      "Im Ofen bei 180°C 10 Min fertig backen.",
    ],
    zutaten_liste: ["2 Zucchini","6 Eier","1 Zwiebel","Olivenöl","Kräuter","Feta optional"],
  },
  {
    id: 4, title: "Hähnchen-Curry", emoji: "🍛",
    kat: "High-Protein", katColor: "#4A5E40",
    time: "35 Min", kcal: 520, schwierigkeit: "Mittel",
    required: ["Hühnerbrust","Kokosmilch","Curry","Zwiebel"],
    optional: ["Knoblauch","Ingwer","Reis","Spinat","Limette","Chili"],
    desc: "Cremig, würzig, sättigend — Stefans Lieblings-Curry.",
    schritte: [
      "Hühnchen würfeln und scharf anbraten.",
      "Zwiebel, Knoblauch und Ingwer dazugeben.",
      "Curry einrühren und kurz rösten.",
      "Kokosmilch angießen, 20 Min köcheln. Mit Reis servieren.",
    ],
    zutaten_liste: ["400g Hühnerbrust","400ml Kokosmilch","1 Zwiebel","2 TL Curry","Knoblauch","Reis"],
  },
  {
    id: 5, title: "Rote Linsensuppe", emoji: "🥣",
    kat: "Vegan", katColor: "#4F7045",
    time: "30 Min", kcal: 360, schwierigkeit: "Leicht",
    required: ["Linsen","Zwiebel","Karotte","Gemüsebrühe"],
    optional: ["Knoblauch","Tomate","Paprikapulver","Kreuzkümmel","Zitrone","Chili"],
    desc: "Wärmend, nährstoffreich, in 30 Minuten fertig.",
    schritte: [
      "Zwiebel und Knoblauch andünsten, Karotte dazugeben.",
      "Paprikapulver und Kreuzkümmel kurz mitrösten.",
      "Linsen und Gemüsebrühe rein, 25 Min köcheln.",
      "Mit Zitronensaft und Salz abschmecken.",
    ],
    zutaten_liste: ["200g rote Linsen","1 Zwiebel","2 Karotten","1L Gemüsebrühe","Gewürze"],
  },
  {
    id: 6, title: "Spinat-Feta-Quesadilla", emoji: "🫓",
    kat: "Vegetarisch", katColor: "#5A7A50",
    time: "15 Min", kcal: 390, schwierigkeit: "Sehr leicht",
    required: ["Tortilla","Spinat","Feta"],
    optional: ["Tomate","Knoblauch","Zwiebel","Joghurt","Chili"],
    desc: "Crispy, cheesy, fertig in 15 Minuten.",
    schritte: [
      "Spinat kurz in Pfanne zusammenfallen lassen.",
      "Feta zerbröseln, mit Spinat auf Tortilla verteilen.",
      "Zweite Tortilla drauf, von beiden Seiten goldbraun braten.",
      "In Stücke schneiden, mit Joghurt servieren.",
    ],
    zutaten_liste: ["2 Tortillas","100g Spinat","80g Feta","Öl"],
  },
  {
    id: 7, title: "Lachs mit Ofengemüse", emoji: "🐟",
    kat: "High-Protein", katColor: "#4A5E40",
    time: "30 Min", kcal: 460, schwierigkeit: "Leicht",
    required: ["Lachs","Zucchini","Tomate"],
    optional: ["Paprika","Zitrone","Knoblauch","Rosmarin","Thymian","Olivenöl"],
    desc: "Alles aufs Blech, Ofen an — Lazy Cooking auf höchstem Niveau.",
    schritte: [
      "Gemüse grob schneiden, mit Öl und Gewürzen auf Blech.",
      "Bei 200°C 15 Min vorbacken.",
      "Lachs drauflegen, mit Zitrone würzen.",
      "Weitere 12 Min backen.",
    ],
    zutaten_liste: ["2 Lachsfilets","1 Zucchini","2 Tomaten","Zitrone","Kräuter","Olivenöl"],
  },
  {
    id: 8, title: "Kürbissuppe", emoji: "🎃",
    kat: "Vegan", katColor: "#4F7045",
    time: "35 Min", kcal: 280, schwierigkeit: "Leicht",
    required: ["Kürbis","Zwiebel","Gemüsebrühe"],
    optional: ["Kokosmilch","Ingwer","Knoblauch","Sahne"],
    desc: "Cremig, süßlich, herbstlich — mit Kokosmilch wird sie perfekt.",
    schritte: [
      "Kürbis schälen und würfeln, Zwiebel hacken.",
      "In Öl andünsten, Gemüsebrühe angießen.",
      "20 Min köcheln bis Kürbis weich ist.",
      "Pürieren, Kokosmilch einrühren, abschmecken.",
    ],
    zutaten_liste: ["1 Hokkaido-Kürbis","1 Zwiebel","800ml Gemüsebrühe","200ml Kokosmilch"],
  },
  {
    id: 9, title: "Hackfleisch-Pfanne", emoji: "🥘",
    kat: "High-Protein", katColor: "#4A5E40",
    time: "25 Min", kcal: 560, schwierigkeit: "Leicht",
    required: ["Hackfleisch","Zwiebel","Knoblauch","Tomaten (Dose)"],
    optional: ["Paprika","Zucchini","Chili","Paprikapulver","Pasta","Reis"],
    desc: "Schnell, sättigend, variantenreich — geht immer.",
    schritte: [
      "Zwiebel und Knoblauch andünsten.",
      "Hackfleisch krümelig anbraten bis braun.",
      "Tomaten und Gewürze rein, 15 Min köcheln.",
      "Mit Pasta, Reis oder Brot servieren.",
    ],
    zutaten_liste: ["400g Hackfleisch","1 Zwiebel","2 Knoblauchzehen","1 Dose Tomaten","Gewürze"],
  },
  {
    id: 10, title: "Süßkartoffel-Bowl", emoji: "🍠",
    kat: "Vegan", katColor: "#4F7045",
    time: "40 Min", kcal: 440, schwierigkeit: "Leicht",
    required: ["Süßkartoffel","Kichererbsen"],
    optional: ["Spinat","Paprika","Kreuzkümmel","Curry","Joghurt","Zitrone"],
    desc: "Farbenfroh, nährstoffreich — Stefans Lieblings-Bowl.",
    schritte: [
      "Süßkartoffel würfeln, mit Kichererbsen bei 200°C 25 Min rösten.",
      "Spinat kurz in Pfanne welken lassen.",
      "Bowl zusammenstellen: Süßkartoffel, Kichererbsen, Spinat.",
      "Joghurt-Zitrone-Dressing drüber.",
    ],
    zutaten_liste: ["2 Süßkartoffeln","1 Dose Kichererbsen","Spinat","Joghurt-Dressing"],
  },
];

// ─── MATCH LOGIK ─────────────────────────────────────────────────────────────
export function findMatches(selectedZutaten: string[]) {
  return REZEPTE
    .map((r) => {
      const requiredHits = r.required.filter((z) => selectedZutaten.includes(z)).length;
      const optionalHits = r.optional.filter((z) => selectedZutaten.includes(z)).length;
      const score = requiredHits / r.required.length;
      const missing = r.required.filter((z) => !selectedZutaten.includes(z));
      return { ...r, score, requiredHits, optionalHits, missing };
    })
    .filter((r) => r.score >= 0.5)
    .sort((a, b) => b.score - a.score || b.optionalHits - a.optionalHits);
}

// ─── ABO OPTIONEN ─────────────────────────────────────────────────────────────
export const ABO_OPTIONEN = [
  {
    id: "monatlich",
    label: "Monatlich",
    preis: "€19",
    sub: "pro Monat",
    detail: "Monatlich kündbar",
    highlighted: false,
    badge: null,
    stripePrice: "price_MONATLICH_HIER_EINTRAGEN",
  },
  {
    id: "jaehrlich",
    label: "Jährlich",
    preis: "€159",
    sub: "pro Jahr",
    detail: "Entspricht €13,25/Monat",
    highlighted: true,
    badge: "Spare €69",
    stripePrice: "price_JAEHRLICH_HIER_EINTRAGEN",
  },
];
