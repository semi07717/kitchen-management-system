export const RESTAURANT_INFO = {
  name: "Aegean Olive Taverna",
  cuisine: "Mediterranean / Greek",
  description:
    "Coastal taverna plates built around cold-pressed olive oil, chargrilled meats, herbs, and slow-simmered classics."
};

export const INITIAL_STOCK = [
  { id: "olive-oil", name: "Olive oil", quantity: 20, unit: "L", minLevel: 4, storageArea: "dry storage" },
  { id: "feta-cheese", name: "Feta cheese", quantity: 12, unit: "kg", minLevel: 2.5, storageArea: "refrigerator" },
  { id: "tomatoes", name: "Tomatoes", quantity: 18, unit: "kg", minLevel: 4, storageArea: "refrigerator" },
  { id: "cucumbers", name: "Cucumbers", quantity: 10, unit: "kg", minLevel: 2, storageArea: "refrigerator" },
  { id: "red-onion", name: "Red onion", quantity: 9, unit: "kg", minLevel: 2, storageArea: "dry storage" },
  { id: "kalamata-olives", name: "Kalamata olives", quantity: 8, unit: "kg", minLevel: 2, storageArea: "refrigerator" },
  { id: "lemon", name: "Lemon", quantity: 60, unit: "pcs", minLevel: 15, storageArea: "refrigerator" },
  { id: "garlic", name: "Garlic", quantity: 4, unit: "kg", minLevel: 1, storageArea: "dry storage" },
  { id: "greek-yogurt", name: "Greek yogurt", quantity: 14, unit: "kg", minLevel: 3, storageArea: "refrigerator" },
  { id: "pita-bread", name: "Pita bread", quantity: 120, unit: "pcs", minLevel: 30, storageArea: "dry storage" },
  { id: "chicken-breast", name: "Chicken breast", quantity: 15, unit: "kg", minLevel: 3.5, storageArea: "freezer" },
  { id: "lamb-shoulder", name: "Lamb shoulder", quantity: 12, unit: "kg", minLevel: 3, storageArea: "freezer" },
  { id: "minced-beef", name: "Minced beef", quantity: 12, unit: "kg", minLevel: 3, storageArea: "freezer" },
  { id: "eggplant", name: "Eggplant", quantity: 10, unit: "kg", minLevel: 2.5, storageArea: "refrigerator" },
  { id: "potatoes", name: "Potatoes", quantity: 25, unit: "kg", minLevel: 6, storageArea: "dry storage" },
  { id: "orzo-pasta", name: "Orzo pasta", quantity: 8, unit: "kg", minLevel: 2, storageArea: "dry storage" },
  { id: "chickpeas", name: "Chickpeas", quantity: 7, unit: "kg", minLevel: 2, storageArea: "dry storage" },
  { id: "shrimp", name: "Shrimp", quantity: 6, unit: "kg", minLevel: 1.5, storageArea: "freezer" },
  { id: "squid", name: "Squid", quantity: 6, unit: "kg", minLevel: 1.5, storageArea: "freezer" },
  { id: "oregano", name: "Dried oregano", quantity: 1.5, unit: "kg", minLevel: 0.3, storageArea: "dry storage" },
  { id: "honey", name: "Wildflower honey", quantity: 5, unit: "kg", minLevel: 1, storageArea: "dry storage" },
  { id: "phyllo-dough", name: "Phyllo dough", quantity: 6, unit: "kg", minLevel: 1.5, storageArea: "freezer" },
  { id: "walnuts", name: "Walnuts", quantity: 3.5, unit: "kg", minLevel: 0.8, storageArea: "dry storage" },
  { id: "flour", name: "Wheat flour", quantity: 15, unit: "kg", minLevel: 4, storageArea: "dry storage" }
];

export const SEED_MENU_ITEMS = [
  { id: "dish-01", name: "Horiatiki Salad", category: "Salads", description: "Crisp village salad with vine tomatoes, cucumbers, olives, red onion, and feta.", price: 8.5, prepTime: 8, photoPath: "images/dish-01.jpg", recipe: [{ ingredientId: "tomatoes", quantity: 0.2 }, { ingredientId: "cucumbers", quantity: 0.12 }, { ingredientId: "kalamata-olives", quantity: 0.06 }, { ingredientId: "red-onion", quantity: 0.05 }, { ingredientId: "feta-cheese", quantity: 0.09 }, { ingredientId: "olive-oil", quantity: 0.03 }, { ingredientId: "oregano", quantity: 0.002 }] },
  { id: "dish-02", name: "Classic Tzatziki", category: "Meze", description: "Strained yogurt dip folded with grated cucumber, garlic, lemon, and olive oil.", price: 6.0, prepTime: 5, photoPath: "images/dish-02.jpg", recipe: [{ ingredientId: "greek-yogurt", quantity: 0.16 }, { ingredientId: "cucumbers", quantity: 0.08 }, { ingredientId: "garlic", quantity: 0.01 }, { ingredientId: "lemon", quantity: 0.5 }, { ingredientId: "olive-oil", quantity: 0.02 }] },
  { id: "dish-03", name: "Warm Pita Basket", category: "Meze", description: "Charred flatbread brushed with herb-infused oil and sea salt.", price: 4.5, prepTime: 6, photoPath: "images/dish-03.jpg", recipe: [{ ingredientId: "pita-bread", quantity: 3 }, { ingredientId: "olive-oil", quantity: 0.025 }, { ingredientId: "oregano", quantity: 0.003 }] },
  { id: "dish-04", name: "Whipped Feta Dip", category: "Meze", description: "Creamy feta blended with roasted garlic, lemon zest, and golden oil.", price: 7.0, prepTime: 6, photoPath: "images/dish-04.jpg", recipe: [{ ingredientId: "feta-cheese", quantity: 0.14 }, { ingredientId: "greek-yogurt", quantity: 0.05 }, { ingredientId: "garlic", quantity: 0.01 }, { ingredientId: "olive-oil", quantity: 0.03 }] },
  { id: "dish-05", name: "Lemon Chickpea Meze", category: "Meze", description: "Simmered chickpeas tossed with citrus juice, onions, and dried oregano.", price: 6.5, prepTime: 9, photoPath: "images/dish-05.jpg", recipe: [{ ingredientId: "chickpeas", quantity: 0.18 }, { ingredientId: "lemon", quantity: 1 }, { ingredientId: "red-onion", quantity: 0.04 }, { ingredientId: "olive-oil", quantity: 0.025 }] },
  { id: "dish-06", name: "Crispy Calamari Rings", category: "Seafood", description: "Lightly floured squid fried crisp and served with fresh lemon wedges.", price: 13.5, prepTime: 11, photoPath: "images/dish-06.jpg", recipe: [{ ingredientId: "squid", quantity: 0.22 }, { ingredientId: "flour", quantity: 0.07 }, { ingredientId: "lemon", quantity: 1 }, { ingredientId: "olive-oil", quantity: 0.04 }] },
  { id: "dish-07", name: "Garlic Saganaki Shrimp", category: "Seafood", description: "Prawns baked in crushed tomato sauce with garlic and crumbled feta.", price: 15.0, prepTime: 13, photoPath: "images/dish-07.jpg", recipe: [{ ingredientId: "shrimp", quantity: 0.2 }, { ingredientId: "tomatoes", quantity: 0.18 }, { ingredientId: "garlic", quantity: 0.015 }, { ingredientId: "feta-cheese", quantity: 0.06 }] },
  { id: "dish-08", name: "Chargrilled Squid Skewers", category: "Seafood", description: "Marinated squid brushed with citrus oil and finished with oregano.", price: 14.5, prepTime: 12, photoPath: "images/dish-08.jpg", recipe: [{ ingredientId: "squid", quantity: 0.2 }, { ingredientId: "olive-oil", quantity: 0.03 }, { ingredientId: "lemon", quantity: 1 }, { ingredientId: "oregano", quantity: 0.003 }] },
  { id: "dish-09", name: "Chicken Souvlaki Plate", category: "Mains", description: "Citrus-marinated chicken skewers served with pita, fries, and tzatziki.", price: 14.0, prepTime: 15, photoPath: "images/dish-09.jpg", recipe: [{ ingredientId: "chicken-breast", quantity: 0.24 }, { ingredientId: "pita-bread", quantity: 2 }, { ingredientId: "potatoes", quantity: 0.18 }, { ingredientId: "greek-yogurt", quantity: 0.08 }] },
  { id: "dish-10", name: "Slow-Braised Lamb Kleftiko", category: "Mains", description: "Tender lamb shoulder roasted with potatoes, garlic, and oregano.", price: 18.5, prepTime: 22, photoPath: "images/dish-10.jpg", recipe: [{ ingredientId: "lamb-shoulder", quantity: 0.28 }, { ingredientId: "potatoes", quantity: 0.2 }, { ingredientId: "garlic", quantity: 0.015 }, { ingredientId: "oregano", quantity: 0.004 }] },
  { id: "dish-11", name: "Layered Eggplant Moussaka", category: "Mains", description: "Roasted aubergine and spiced beef bake topped with creamy sauce.", price: 16.5, prepTime: 20, photoPath: "images/dish-11.jpg", recipe: [{ ingredientId: "eggplant", quantity: 0.22 }, { ingredientId: "minced-beef", quantity: 0.18 }, { ingredientId: "tomatoes", quantity: 0.12 }, { ingredientId: "flour", quantity: 0.04 }] },
  { id: "dish-12", name: "Lemon Herb Chicken Bowl", category: "Mains", description: "Pan-seared chicken breast over tomato-herb orzo with olives.", price: 15.5, prepTime: 16, photoPath: "images/dish-12.jpg", recipe: [{ ingredientId: "chicken-breast", quantity: 0.22 }, { ingredientId: "orzo-pasta", quantity: 0.16 }, { ingredientId: "lemon", quantity: 1 }, { ingredientId: "kalamata-olives", quantity: 0.04 }] },
  { id: "dish-13", name: "Beef Giouvetsi", category: "Mains", description: "Clay-pot beef mince and orzo simmered in rich tomato broth.", price: 16.0, prepTime: 19, photoPath: "images/dish-13.jpg", recipe: [{ ingredientId: "minced-beef", quantity: 0.2 }, { ingredientId: "orzo-pasta", quantity: 0.18 }, { ingredientId: "tomatoes", quantity: 0.2 }, { ingredientId: "feta-cheese", quantity: 0.05 }] },
  { id: "dish-14", name: "Briami Oven Vegetables", category: "Mains", description: "Tray-roasted eggplant, potatoes, tomatoes, and onions in olive oil.", price: 12.5, prepTime: 18, photoPath: "images/dish-14.jpg", recipe: [{ ingredientId: "eggplant", quantity: 0.16 }, { ingredientId: "potatoes", quantity: 0.16 }, { ingredientId: "tomatoes", quantity: 0.16 }, { ingredientId: "red-onion", quantity: 0.06 }, { ingredientId: "olive-oil", quantity: 0.04 }] },
  { id: "dish-15", name: "Lamb Keftedes Platter", category: "Mains", description: "Herb-packed lamb meatballs with warm pita and cucumber dip.", price: 17.0, prepTime: 16, photoPath: "images/dish-15.jpg", recipe: [{ ingredientId: "lamb-shoulder", quantity: 0.22 }, { ingredientId: "red-onion", quantity: 0.05 }, { ingredientId: "pita-bread", quantity: 2 }, { ingredientId: "greek-yogurt", quantity: 0.07 }] },
  { id: "dish-16", name: "Shrimp Orzo Skillet", category: "Seafood", description: "Sauteed shrimp folded into lemony orzo with cherry tomatoes.", price: 17.5, prepTime: 14, photoPath: "images/dish-16.jpg", recipe: [{ ingredientId: "shrimp", quantity: 0.19 }, { ingredientId: "orzo-pasta", quantity: 0.15 }, { ingredientId: "tomatoes", quantity: 0.12 }, { ingredientId: "lemon", quantity: 0.5 }] },
  { id: "dish-17", name: "Ladolemono Potatoes", category: "Sides", description: "Golden roasted potatoes finished with bright lemon-oil emulsion.", price: 6.5, prepTime: 14, photoPath: "images/dish-17.jpg", recipe: [{ ingredientId: "potatoes", quantity: 0.28 }, { ingredientId: "olive-oil", quantity: 0.035 }, { ingredientId: "lemon", quantity: 1 }] },
  { id: "dish-18", name: "Baked Feta & Tomato", category: "Sides", description: "Oven-bubbled feta block with tomatoes, onions, and chili-herb oil.", price: 9.0, prepTime: 12, photoPath: "images/dish-18.jpg", recipe: [{ ingredientId: "feta-cheese", quantity: 0.18 }, { ingredientId: "tomatoes", quantity: 0.15 }, { ingredientId: "red-onion", quantity: 0.04 }, { ingredientId: "olive-oil", quantity: 0.025 }] },
  { id: "dish-19", name: "Honey Walnut Baklava", category: "Desserts", description: "Crisp phyllo layers layered with toasted walnuts and honey syrup.", price: 7.5, prepTime: 7, photoPath: "images/dish-19.jpg", recipe: [{ ingredientId: "phyllo-dough", quantity: 0.12 }, { ingredientId: "walnuts", quantity: 0.08 }, { ingredientId: "honey", quantity: 0.06 }] },
  { id: "dish-20", name: "Honey Yogurt Parfait", category: "Desserts", description: "Thick strained yogurt drizzled with wildflower honey and walnuts.", price: 6.5, prepTime: 4, photoPath: "images/dish-20.jpg", recipe: [{ ingredientId: "greek-yogurt", quantity: 0.2 }, { ingredientId: "honey", quantity: 0.05 }, { ingredientId: "walnuts", quantity: 0.04 }] }
];
