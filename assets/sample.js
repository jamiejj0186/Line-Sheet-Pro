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
      id: "olh6",
      name: "Coconut Dish Sponge — 6 Pack",
      sku: "OLH-CLSP-6PK",
      ws: "4.95",
      msrp: "9.95",
      moq: "8",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.six : ""),
      note: "Plant-based cellulose with a coconut-husk scrub layer. Odor-free, non-scratch and individually wrapped."
    },
    {
      id: "olh10",
      name: "Coconut Dish Sponge — 10 Pack",
      sku: "OLH-CLSP-10PK",
      ws: "6.50",
      msrp: "13.95",
      moq: "8",
      photo: (typeof LSP_IMG !== "undefined" ? LSP_IMG.ten : ""),
      note: "The same sponge, ten to a retail-ready kraft box — the best value per sponge on the shelf."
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
