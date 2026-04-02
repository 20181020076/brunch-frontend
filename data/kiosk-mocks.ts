import type { KioskCategory, KioskProduct } from "@/types/kiosk";

/** Unsplash photo id: segment after `photo-` */
const unsplash = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=960&q=82`;

export const kioskCategories: KioskCategory[] = [
  {
    id: "cat-featured",
    slug: "destacados",
    name: "Destacados",
    subtitle: "Selección del chef · ingredientes de temporada",
    description:
      "Platos que definen nuestra cocina: equilibrados, llenos de color y pensados para empezar bien el día.",
    icon: "sparkles",
  },
  {
    id: "cat-bowls",
    slug: "bowls",
    name: "Bowls",
    subtitle: "Bases nutritivas, toppings honestos",
    description:
      "Arroz, quinoa, greens y proteínas cocinadas con mimo. Cada bowl es un plato completo.",
    icon: "bowl",
  },
  {
    id: "cat-salads",
    slug: "ensaladas",
    name: "Ensaladas",
    subtitle: "Verde que satisface",
    description:
      "Ensaladas generosas con vinagretas caseras, frutos secos tostados y quesos curados.",
    icon: "leaf",
  },
  {
    id: "cat-wraps",
    slug: "wraps",
    name: "Wraps",
    subtitle: "Envueltos listos para llevar",
    description:
      "Tortillas integrales rellenas de proteína magra, hummus y vegetales crujientes.",
    icon: "wrap",
  },
  {
    id: "cat-sandwiches",
    slug: "sandwiches",
    name: "Sándwiches",
    subtitle: "Entre panes artesanos",
    description:
      "Panes de masa madre, ingredientes slow food y texturas que funcionan en cada mordida.",
    icon: "sandwich",
  },
  {
    id: "cat-protein",
    slug: "proteinas",
    name: "Proteínas",
    subtitle: "Fuerza sin sacrificar frescura",
    description:
      "Pechugas a la plancha, salmón al horno y opciones vegetales ricas en proteína.",
    icon: "protein",
  },
  {
    id: "cat-smoothies",
    slug: "smoothies",
    name: "Smoothies",
    subtitle: "Batidos espesos, fruta real",
    description:
      "Sin jarabes añadidos. Base de fruta congelada, vegetales y leches vegetales.",
    icon: "smoothie",
  },
  {
    id: "cat-juices",
    slug: "jugos",
    name: "Jugos",
    subtitle: "Prensados y vibrantes",
    description:
      "Combinaciones cítricas y detox suaves, servidos bien fríos.",
    icon: "juice",
  },
  {
    id: "cat-coffee",
    slug: "cafe",
    name: "Café",
    subtitle: "Especialidad, tueste consciente",
    description:
      "Espresso, filtros y bebidas con leche de avena de barista.",
    icon: "coffee",
  },
  {
    id: "cat-snacks",
    slug: "snacks",
    name: "Snacks",
    subtitle: "Picoteo con criterio",
    description:
      "Frutos secos, hummus con crudités y opciones bajas en azúcar añadido.",
    icon: "snack",
  },
  {
    id: "cat-dessert",
    slug: "postres",
    name: "Postres saludables",
    subtitle: "Dulzor natural",
    description:
      "Parfaits, energía balls y postres sin culpa elaborados en cocina.",
    icon: "dessert",
  },
  {
    id: "cat-kids",
    slug: "kids",
    name: "Kids",
    subtitle: "Pequeños comensales",
    description:
      "Porciones adecuadas, ingredientes reconocibles y menos sodio.",
    icon: "kids",
  },
];

export const kioskProducts: KioskProduct[] = [
  {
    id: "p-green-bowl",
    categoryId: "cat-featured",
    name: "Green Protein Bowl",
    description:
      "Quinoa, edamame, kale massaged, aguacate y aderezo de tahini cítrico.",
    priceCents: 1390,
    imageUrl: unsplash("1512621776951-a57141f2eefd"),
    imageAlt: "Bowl verde con vegetales y quinoa",
    badges: ["High protein", "Bestseller"],
  },
  {
    id: "p-mediterranean-wrap",
    categoryId: "cat-featured",
    name: "Mediterranean Wrap",
    description:
      "Pollo herbáceo, tzatziki ligero, tomate y pepino en tortilla integral.",
    priceCents: 990,
    imageUrl: unsplash("1626700051175-6818013e1d4f"),
    imageAlt: "Wrap mediterráneo cortado",
    badges: ["Fresh"],
  },
  {
    id: "p-avocado-salad",
    categoryId: "cat-featured",
    name: "Chicken Avocado Salad",
    description:
      "Mix de hojas, pollo a la parrilla, aguacate, granada y vinagreta de mostaza y miel.",
    priceCents: 1290,
    imageUrl: unsplash("1546069901-ba9599a7e63c"),
    imageAlt: "Ensalada con pollo y aguacate",
    badges: ["High protein"],
  },
  {
    id: "p-mango-smoothie",
    categoryId: "cat-featured",
    name: "Mango Smoothie",
    description:
      "Mango Alphonso, plátano, jengibre y leche de coco. Textura sedosa.",
    priceCents: 690,
    imageUrl: unsplash("1623065422902-30a2d299bbe4"),
    imageAlt: "Smoothie amarillo en vaso",
    badges: ["Vegan", "Low sugar"],
  },
  {
    id: "p-cold-brew",
    categoryId: "cat-featured",
    name: "Cold Brew Latte",
    description:
      "Cold brew 18 h, leche de avena texturizada y un toque de vainilla natural.",
    priceCents: 520,
    imageUrl: unsplash("1461023058943-07fcbe16d735"),
    imageAlt: "Café cold brew con hielo",
    badges: ["Bestseller"],
  },
  {
    id: "p-parfait",
    categoryId: "cat-featured",
    name: "Greek Yogurt Parfait",
    description:
      "Yogur griego, granola horneada, arándanos y miel de azahar.",
    priceCents: 640,
    imageUrl: unsplash("1488477181946-6428a0291777"),
    imageAlt: "Parfait de yogur con frutos rojos",
    badges: ["High protein"],
  },
  {
    id: "p-salmon-bowl",
    categoryId: "cat-bowls",
    name: "Nordic Salmon Bowl",
    description:
      "Arroz integral, salmón confitado, eneldo, pepino y crema agria ligera.",
    priceCents: 1590,
    imageUrl: unsplash("1547592180-85f173990554"),
    imageAlt: "Bowl con salmón",
    badges: ["High protein", "Fresh"],
  },
  {
    id: "p-tofu-bowl",
    categoryId: "cat-bowls",
    name: "Teriyaki Tofu Bowl",
    description:
      "Tofu marinado, arroz jasmine, broccolini salteado y sésamo tostado.",
    priceCents: 1190,
    imageUrl: unsplash("1540189549336-e6e99c3679fe"),
    imageAlt: "Bowl con tofu y vegetales",
    badges: ["Vegan"],
  },
  {
    id: "p-poke-bowl",
    categoryId: "cat-bowls",
    name: "Citrus Tuna Poke",
    description:
      "Atún sashimi-grade, edamame, algas wakame y aderezo ponzu suave.",
    priceCents: 1490,
    imageUrl: unsplash("1579584427875-43f404507b6b"),
    imageAlt: "Poke bowl con atún",
    badges: ["Fresh", "High protein"],
  },
  {
    id: "p-caesar",
    categoryId: "cat-salads",
    name: "Modern Caesar",
    description:
      "Kale, anchoas sostenibles, parmesano curado y aderezo de yogur.",
    priceCents: 1120,
    imageUrl: unsplash("1550304943-4f24f48ddedb"),
    imageAlt: "Ensalada César en bowl",
    badges: ["Fresh"],
  },
  {
    id: "p-beet",
    categoryId: "cat-salads",
    name: "Roasted Beet & Goat Cheese",
    description:
      "Remolacha asada, queso de cabra, nueces y vinagreta de frambuesa.",
    priceCents: 1180,
    imageUrl: unsplash("1505253716362-afaea1d3d1af"),
    imageAlt: "Ensalada con remolacha",
    badges: ["Fresh"],
  },
  {
    id: "p-greek-salad",
    categoryId: "cat-salads",
    name: "Garden Greek",
    description:
      "Pepino, tomate cherry, aceitunas kalamata, feta y orégano fresco.",
    priceCents: 1040,
    imageUrl: unsplash("1540189549336-e6e99c3679fe"),
    imageAlt: "Ensalada griega colorida",
    badges: ["Fresh"],
  },
  {
    id: "p-falafel-wrap",
    categoryId: "cat-wraps",
    name: "Falafel & Tahini Wrap",
    description:
      "Falafel horneado, col morada, pickles y salsa de tahini limón.",
    priceCents: 920,
    imageUrl: unsplash("1528735602780-2552fd3945a3"),
    imageAlt: "Wrap de falafel",
    badges: ["Vegan", "Fresh"],
  },
  {
    id: "p-chicken-wrap",
    categoryId: "cat-wraps",
    name: "Chipotle Chicken Wrap",
    description:
      "Pechuga marinada, aguacate, maíz asado y yogurt chipotle suave.",
    priceCents: 980,
    imageUrl: unsplash("1626700051175-6818013e1d4f"),
    imageAlt: "Wrap de pollo",
    badges: ["High protein"],
  },
  {
    id: "p-caprese-sando",
    categoryId: "cat-sandwiches",
    name: "Heirloom Caprese",
    description:
      "Tomate heirloom, burrata, pesto de albahaca y pan de centeno.",
    priceCents: 1140,
    imageUrl: unsplash("1553909474-ef6b3bc3de08"),
    imageAlt: "Sándwich caprese",
    badges: ["Fresh"],
  },
  {
    id: "p-turkey-sando",
    categoryId: "cat-sandwiches",
    name: "Smoked Turkey & Fig",
    description:
      "Pavo ahumado, mermelada de higo casera, rúcula y queso trufado.",
    priceCents: 1210,
    imageUrl: unsplash("1550507992-eb63ffee0847"),
    imageAlt: "Sándwich de pavo",
    badges: ["Bestseller"],
  },
  {
    id: "p-grilled-chicken",
    categoryId: "cat-protein",
    name: "Herb Grilled Chicken",
    description:
      "Pechuga 200 g, hierbas frescas, limón asado y salsa chimichurri.",
    priceCents: 1090,
    imageUrl: unsplash("1604908176984-89b57d5b90a4"),
    imageAlt: "Pollo a la parrilla",
    badges: ["High protein"],
  },
  {
    id: "p-salmon-fillet",
    categoryId: "cat-protein",
    name: "Oven Salmon Fillet",
    description:
      "Lomo de salmón noruego, eneldo, limón y mantequilla clarificada.",
    priceCents: 1680,
    imageUrl: unsplash("1467003909585-2f8a72700288"),
    imageAlt: "Salmón al horno",
    badges: ["Fresh", "High protein"],
  },
  {
    id: "p-berry-smoothie",
    categoryId: "cat-smoothies",
    name: "Forest Berry Blend",
    description:
      "Frutos rojos, plátano, espinaca baby y leche de almendra.",
    priceCents: 720,
    imageUrl: unsplash("1610970881699-44a38cf49664"),
    imageAlt: "Smoothie morado",
    badges: ["Vegan", "Low sugar"],
  },
  {
    id: "p-green-smoothie",
    categoryId: "cat-smoothies",
    name: "Glow Green",
    description:
      "Manzana verde, pepino, kale, lima y un toque de menta.",
    priceCents: 680,
    imageUrl: unsplash("1610970881699-44a38cf49664"),
    imageAlt: "Smoothie verde",
    badges: ["Vegan", "Fresh"],
  },
  {
    id: "p-orange-juice",
    categoryId: "cat-juices",
    name: "Cold Press Orange",
    description:
      "Naranjas Valencia recién exprimidas, servido con hielo mineral.",
    priceCents: 480,
    imageUrl: unsplash("1600271886732-f7cd400bb6b6"),
    imageAlt: "Zumo de naranja",
    badges: ["Fresh"],
  },
  {
    id: "p-detox-juice",
    categoryId: "cat-juices",
    name: "Citrus Detox",
    description:
      "Pomelo rosa, limón, jengibre y un chorrito de agua de coco.",
    priceCents: 520,
    imageUrl: unsplash("1544145945-f90425340c7e"),
    imageAlt: "Jugo cítrico",
    badges: ["Low sugar"],
  },
  {
    id: "p-flat-white",
    categoryId: "cat-coffee",
    name: "Flat White",
    description:
      "Doble ristretto, microespuma de leche de avena.",
    priceCents: 420,
    imageUrl: unsplash("1572442388791-b20fc977d9c8"),
    imageAlt: "Café con leche arte latte",
    badges: ["Bestseller"],
  },
  {
    id: "p-matcha",
    categoryId: "cat-coffee",
    name: "Ceremonial Matcha Latte",
    description:
      "Matcha ceremonial, leche de avena vaporizada y vainilla natural.",
    priceCents: 490,
    imageUrl: unsplash("1515825838458-f2a708b5e3cd"),
    imageAlt: "Matcha latte",
    badges: ["Vegan"],
  },
  {
    id: "p-hummus",
    categoryId: "cat-snacks",
    name: "Hummus Trio & Crudités",
    description:
      "Clásico, remolacha y za'atar con zanahoria, apio y pepino.",
    priceCents: 760,
    imageUrl: unsplash("1574484284002-612d3d4a0a81"),
    imageAlt: "Hummus con verduras",
    badges: ["Vegan", "Fresh"],
  },
  {
    id: "p-nuts",
    categoryId: "cat-snacks",
    name: "Roasted Nut Mix",
    description:
      "Almendras, anacardos y nueces con romero y sal marina.",
    priceCents: 540,
    imageUrl: unsplash("1599599810769-bcde5a160d32"),
    imageAlt: "Frutos secos tostados",
    badges: ["High protein"],
  },
  {
    id: "p-chia",
    categoryId: "cat-dessert",
    name: "Chia Coconut Pudding",
    description:
      "Chía, leche de coco, mango laminado y coco rallado tostado.",
    priceCents: 620,
    imageUrl: unsplash("1488477181946-6428a0291777"),
    imageAlt: "Pudin de chía",
    badges: ["Vegan", "Low sugar"],
  },
  {
    id: "p-energy-balls",
    categoryId: "cat-dessert",
    name: "Cacao Energy Balls",
    description:
      "Dátiles, cacao puro, avena y sal Maldon. Pack de tres.",
    priceCents: 450,
    imageUrl: unsplash("1606313564200-e75d0e9cf6f1"),
    imageAlt: "Bolitas energéticas",
    badges: ["Vegan"],
  },
  {
    id: "p-kids-box",
    categoryId: "cat-kids",
    name: "Little Explorer Box",
    description:
      "Pollo empanado al horno, patatas baby y manzana en gajos.",
    priceCents: 790,
    imageUrl: unsplash("1543339497-ccf3e8cc83c5"),
    imageAlt: "Caja de comida infantil",
    badges: ["Fresh"],
  },
  {
    id: "p-kids-pasta",
    categoryId: "cat-kids",
    name: "Veggie Pasta Twirls",
    description:
      "Pasta integral, salsa de tomate suave y queso rallado.",
    priceCents: 720,
    imageUrl: unsplash("1563379926898-05f4575a45d8"),
    imageAlt: "Pasta para niños",
    badges: ["Bestseller"],
  },
];
