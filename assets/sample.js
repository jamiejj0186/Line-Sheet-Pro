/* LineSheetPro — demo seed data.
   The sample sheet you see in the app and on the landing page is Oluni Home's
   real catalog, so a new account opens on something that looks finished. */

var LSP_SAMPLE = {
  brand: {
    name: "Oluni Home",
    tagline: "Plastic-free kitchen essentials made for everyday use.",
    website: "olunihome.com",
    email: "info@everalabs-us.com",
    logo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.logo : ""),
    accent: "#6E7A5F"
  },
  terms: {
    first: "$250",
    reorder: "$150",
    lead: "3–5 business days",
    pay: "Net 30 · first order prepaid"
  },
  fob: "FOB Los Angeles, CA",
  products: [
    {
      id: "sdc-bot",
      name: "Swedish Dishcloth Set — Botanical (3-Pack)",
      sku: "OLH-SDC-BOT-3PK",
      ws: "6.25",
      msrp: "14.95",
      moq: "6",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.botanical : ""),
      note: "Three 20 × 18 cm cellulose cloths in a hand-drawn olive-branch print. Replaces up to 17 rolls of paper towel; machine washable."
    },
    {
      id: "sdc-cit",
      name: "Swedish Dishcloth — Citrus & Herbs (3-Pack)",
      sku: "OLH-SDC-CIT-3PK",
      ws: "6.25",
      msrp: "14.95",
      moq: "6",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.citrus : ""),
      note: "The same cloth in lemon, herb and blossom prints, one of each to a pack. Sits next to the Botanical set on the shelf."
    },
    {
      id: "brush",
      name: "Bamboo & Sisal Dish Brush Set",
      sku: "OL-BDB-3PC",
      ws: "5.50",
      msrp: "10.95",
      moq: "6",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.brush : ""),
      note: "One bamboo handle with two replaceable sisal heads. Plastic-free from handle to bristle."
    },
    {
      id: "loofah",
      name: "Loofah & Cellulose Sponge — 3 Pack",
      sku: "OLH-LCS-3PK",
      ws: "4.95",
      msrp: "10.95",
      moq: "6",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.loofah : ""),
      note: "A natural loofah scrub top over a soft cellulose core. 100% plastic-free and compostable."
    }
  ]
};
