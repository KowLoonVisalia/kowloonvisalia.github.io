// Kow Loon menu data, typed from the printed dinner and to-go menus (Dec 2026 proof).
// Each item: [Chinese name, English name, price, spicy?, short description]
// spicy: 1 = marked Hot & Spicy on the printed menu.
window.MENU = [
  {
    id: "lunch", name: "Lunch", zh: "午餐",
    note: "Served 11:00 AM to 4:00 PM. No soup with take-out.",
    combos: [
      { name: "Combination A", price: "12.50", items: ["Soup", "Chicken Chow Mein", "Fried Shrimp", "Pork Fried Rice", "Fried Won Ton"] },
      { name: "Combination B", price: "13.75", items: ["Soup", "Chicken Chow Mein", "Fried Shrimp", "Pork Fried Rice", "Egg Foo Young"] },
      { name: "Combination C", price: "13.75", items: ["Soup", "Chicken Chow Mein", "Pork Fried Rice", "Sweet and Sour Pork"] }
    ],
    subhead: "Special lunch plates",
    subnote: "Served with soup and pork fried rice, chicken chow mein or steamed rice. Add $3.00 after 4:00 PM.",
    items: [
      ["", "Mongolian Beef", "13.50", 1],
      ["", "Mandarin Chicken", "13.50", 1],
      ["", "Fresh Mushroom with Shrimp", "14.25"],
      ["", "Beef, Chicken or Pork with Seasonal Vegetables", "13.50"],
      ["", "Shrimp with Seasonal Vegetables", "14.25"],
      ["", "Spicy Pork", "14.25", 1],
      ["", "Kung Pao Chicken", "13.50", 1],
      ["", "Salt and Pepper Fish or Chicken", "14.25", 1],
      ["", "Chicken or Beef Broccoli", "13.50"],
      ["", "Beef, Pork or Chicken Chop Suey", "13.50"],
      ["", "Shrimp with Honey Walnut", "14.25"],
      ["", "Orange Chicken or Sesame Chicken", "14.25", 1],
      ["", "Fresh Mushroom with Chicken or Beef", "13.50"],
      ["", "Lemon Fish or Ginger Fish", "14.25"],
      ["", "Kung Pao Vegetables", "12.50", 1]
    ]
  },
  {
    id: "family", name: "Family dinners", zh: "家庭套餐",
    note: "No soup with take-out.",
    combos: [
      { name: "Special Mandarin Dinner", price: "24.50 per person", sub: "For two or more",
        items: ["Soup", "Appetizer: Pot Stickers", "Entrée, one per person: Mongolian Beef*, Peking Pork, Beef Broccoli, Mandarin Chicken*, Sizzling Steak Cube, Shrimp with Snow Peas, Kung Pao Chicken*, Cha Shui Gai Pan", "Pork fried rice or steamed rice"] },
      { name: "Authentic Chinese Dinner", price: "49.00 for two", sub: "Soup, fried shrimp and pot stickers, then sizzling rice wor bar, beef with oyster sauce and pork fried rice",
        items: ["For three, $73.50: add Orange Chicken*", "For four, $98.00: add BBQ Pork with Seasonal Vegetables", "For five, $122.50: add Sweet & Sour Pork", "For six, $147.00: add Shrimp with Cashew Nut"] }
    ],
    subhead: "Combination dinners",
    subnote: "Served any time. Order one each, or family style for 3 or more of the same dinner.",
    combos2: [
      { name: "Dinner No. 1", price: "21.95", items: ["Soup", "Chicken Chow Mein", "Egg Foo Young", "Pork Fried Rice", "Fried Shrimp", "Fried Won Ton", "Orange Chicken*", "Broccoli Beef"] },
      { name: "Dinner No. 2", price: "22.95", items: ["Soup", "Chicken Chow Mein", "Pork Fried Rice", "Almond Chicken", "Sweet & Sour Pork", "Fried Shrimp", "Egg Foo Young", "Egg Roll", "Fried Won Ton"] },
      { name: "Dinner No. 3", price: "10.35", sub: "For children only", items: ["Soup", "Chicken Chow Mein or Fried Rice", "French Fries", "Chicken Strip"] }
    ]
  },
  {
    id: "chef", name: "Chef's specialties", zh: "特別介紹",
    items: [
      ["青豆牛肉", "Beef with Green Bean", "16.50", 1],
      ["青豆雞肉", "Chicken with Green Bean", "16.50", 1],
      ["青豆蝦", "Shrimp with Green Bean", "17.95", 1],
      ["合桃蝦", "Shrimp with Honey Walnut", "20.95"],
      ["木須蝦", "Mu Shu Shrimp", "17.25", 0, "Shredded pork, egg and vegetables in our special sauce, served with 4 pancakes."],
      ["木須肉", "Mu Shu Pork, Chicken or Beef", "17.25", 0, "Shredded pork, egg and vegetables in our special sauce, served with 4 pancakes."],
      ["檸檬雞", "Lemon Chicken", "18.50", 0, "Fine cut tender white meat, fried golden and sautéed in our special sauce."],
      ["香橙雞", "Orange Chicken", "18.50", 1, "Tender chicken deep fried and sautéed in our special sauce."],
      ["窩巴", "Sizzling Rice Wor Bar", "18.50", 0, "Fresh shrimp, roast pork, chicken and mixed Chinese vegetables."],
      ["蒙古牛肉", "Mongolian Beef", "18.50", 1, "Sliced tender beef with chili and vegetables."],
      ["京醬雞球", "Mandarin Chicken", "18.50", 1, "Sliced tender chicken with chili and vegetables."],
      ["京都豬肉", "Peking Pork", "17.95", 0, "Breaded spareribs, deep fried and sautéed in our chef's sweet and sour sauce."],
      ["芝麻雞", "Sesame Chicken", "18.50", 1, "Tender chicken in our chef's special sweet and sour sauce."],
      ["兩面黃", "Special Pan Fried Noodle", "20.95", 0, "Chicken, beef, pork and shrimp with mixed vegetables on pan fried noodles."]
    ]
  },
  {
    id: "appetizers", name: "Appetizers", zh: "頭枱",
    items: [
      ["九龍頭枱", "Kowloon Appetizers", "15.75"],
      ["九龍炸雲吞", "Kowloon Fried Won Ton", "14.75"],
      ["炸雲吞", "Fried Won Ton", "10.45"],
      ["春捲", "Egg Rolls", "12.50"],
      ["炸雞翼", "Fried Chicken Strips", "14.95"],
      ["叉燒", "Sliced BBQ Pork", "15.50"],
      ["鍋貼", "Pot Stickers", "15.50"],
      ["雞沙律", "Chicken Salad", "15.50"],
      ["炸蝦", "Fried Shrimp", "15.50"],
      ["薯條", "French Fries", "9.50"],
      ["芝士雲吞", "Cheese Won Ton", "12.50"],
      ["紙包雞", "Foil Paper Chicken", "15.50"]
    ]
  },
  {
    id: "soup", name: "Soup", zh: "湯類",
    items: [
      ["例湯", "Dinner Soup", "4.00 small · 11.25 large"],
      ["蛋花湯", "Egg Flower Soup (no meat)", "11.25"],
      ["雲吞湯", "Won Ton Soup", "13.95"],
      ["鍋巴湯", "Sizzling Rice Soup", "15.50"],
      ["酸辣湯", "Hot and Sour Soup", "15.50", 1],
      ["窩雲吞湯", "Wor Won Ton Soup", "15.50"],
      ["海鮮湯", "Seafood Soup", "15.50"]
    ]
  },
  {
    id: "noodles", name: "Boiled noodles", zh: "湯麵類",
    items: [
      ["叉燒麵", "Roast Pork Noodle", "13.25"],
      ["牛肉麵", "Beef Noodle", "13.25"],
      ["雞球麵", "Chicken Noodle", "13.25"],
      ["蝦球麵", "Shrimp Noodle", "15.50"],
      ["窩麵", "Wor Mein", "15.50"],
      ["窩雲吞麵", "Wor Won Ton Mein", "15.50"]
    ]
  },
  {
    id: "chowmein", name: "Chow mein", zh: "炒麵類",
    items: [
      ["九龍炒麵", "Kowloon Chow Mein", "15.50"],
      ["叉燒炒麵", "Pork Chow Mein", "13.25"],
      ["牛肉炒麵", "Beef Chow Mein", "13.25"],
      ["雞球炒麵", "Chicken Chow Mein", "13.25"],
      ["蝦球炒麵", "Shrimp Chow Mein", "15.50"],
      ["牛肉蕃茄炒麵", "Beef Tomato Chow Mein", "15.50"],
      ["什菜炒麵", "Fresh Vegetable Chow Mein", "13.25"],
      ["上海炒麵", "Shanghai Chow Mein", "15.95", 1],
      ["上海炒粉", "Shanghai Chow Fun", "15.95", 1],
      ["星州炒粉", "Singapore Chow Fun", "15.95", 1],
      ["牛肉或雞炒粉", "Beef or Chicken Chow Fun", "15.50"],
      ["九龍或蝦炒粉", "Kowloon or Shrimp Chow Fun", "15.95"]
    ]
  },
  {
    id: "rice", name: "Fried rice", zh: "炒飯類",
    items: [
      ["九龍炒飯", "Kowloon Fried Rice", "15.50"],
      ["叉燒炒飯", "Pork Fried Rice", "13.25"],
      ["雞炒飯", "Chicken Fried Rice", "13.25"],
      ["牛肉炒飯", "Beef Fried Rice", "13.25"],
      ["蝦炒飯", "Shrimp Fried Rice", "15.50"],
      ["素菜炒飯", "Vegetable Fried Rice", "13.25"],
      ["白飯", "Steamed Rice", "4.25"]
    ]
  },
  {
    id: "seafood", name: "Seafood", zh: "海鮮類",
    items: [
      ["椒鹽魷魚", "Calamari with Pepper & Salt", "17.95", 1],
      ["椒鹽魚", "Fish with Pepper & Salt", "17.95", 1],
      ["檸檬魚", "Lemon Fish", "17.95"],
      ["薑汁魚", "Fish with Ginger", "17.95"],
      ["檸檬蝦", "Lemon Shrimp", "18.95"],
      ["椒鹽蝦", "Shrimp with Pepper & Salt", "18.95", 1],
      ["合桃蝦", "Shrimp with Honey Walnut", "20.95"],
      ["宮保蝦", "Kung Pao Shrimp", "17.95", 1],
      ["豉椒蝦", "Shrimp with Black Bean Sauce", "17.95"],
      ["四川蝦", "Szechuan Shrimp", "17.95", 1],
      ["蝦龍蝦", "Shrimp with Lobster Sauce", "17.95"],
      ["鮮菇蝦", "Fresh Mushroom Shrimp", "17.95"],
      ["雪豆蝦", "Shrimp with Snow Peas", "17.95"],
      ["腰果蝦", "Shrimp with Cashew Nut", "17.95"],
      ["甜酸蝦", "Sweet & Sour Shrimp", "18.95"],
      ["西蘭蝦", "Shrimp with Broccoli", "17.95"],
      ["什菜蝦", "Shrimp with Seasonal Vegetables", "17.95"],
      ["北京魚", "Fish with Beijing Sauce", "20.95"]
    ]
  },
  {
    id: "chicken", name: "Chicken", zh: "雞類",
    items: [
      ["杏仁雞", "Almond Chicken", "16.25"],
      ["咖喱雞", "Curry Chicken", "16.25", 1],
      ["豉汁雞球", "Chicken with Black Bean Sauce", "16.25"],
      ["西蘭雞球", "Chicken with Broccoli", "16.25"],
      ["宮保雞球", "Kung Pao Chicken", "16.25", 1],
      ["腰果雞球", "Cashew Nut Chicken", "16.25"],
      ["香橙雞球", "Orange Chicken", "18.50", 1],
      ["芝麻雞球", "Sesame Chicken", "18.50", 1],
      ["鮮菇雞球", "Chicken with Fresh Mushroom", "17.25"],
      ["什菜雞", "Chicken with Seasonal Vegetables", "17.25"],
      ["雪豆雞球", "Chicken with Snow Peas", "17.25"],
      ["甜酸雞球", "Sweet & Sour Chicken", "17.25"],
      ["四川雞", "Szechuan Chicken", "17.25", 1],
      ["京醬雞", "Mandarin Chicken", "18.50", 1],
      ["檸檬雞", "Lemon Chicken", "18.50"],
      ["蜜汁雞球", "Honey Walnut Chicken", "18.50"],
      ["椒鹽雞", "Salt & Pepper Chicken", "18.50", 1],
      ["蒜茸雞", "Garlic Chicken", "18.50", 1],
      ["日式雞", "Japanese Style Chicken", "16.25"]
    ]
  },
  {
    id: "beef", name: "Beef", zh: "牛肉類",
    items: [
      ["蒙古牛肉", "Mongolian Beef", "18.50", 1],
      ["雪豆牛肉", "Beef with Snow Peas", "17.00"],
      ["咖喱牛肉", "Curry Beef", "17.00", 1],
      ["豉汁牛肉", "Beef with Black Bean Sauce", "17.00"],
      ["西蘭牛肉", "Beef with Broccoli", "17.00"],
      // Printed menu pairs 蒜茸牛肉 (garlic beef) with "Beef w/ Seasonal Vegetables" and
      // 什菜牛肉 (vegetable beef) with "Garlic Beef". Kept as printed until Xiulian confirms.
      ["蒜茸牛肉", "Beef with Seasonal Vegetables", "17.00", 1],
      ["什菜牛肉", "Garlic Beef", "18.50"],
      ["薑絲牛肉", "Beef with Ginger", "18.50"],
      ["豆腐牛肉", "Beef with Bean Cake", "17.00"],
      ["蠔油牛肉", "Beef with Oyster Sauce", "18.50"],
      ["蕃茄牛肉", "Beef with Tomatoes", "17.00"],
      ["鮮菇牛肉", "Fresh Mushroom Beef", "17.00"],
      ["黑椒牛肉", "Beef with Black Pepper", "18.50", 1],
      ["芝麻牛肉", "Sesame Beef", "18.50", 1]
    ]
  },
  {
    id: "pork", name: "Pork", zh: "豬肉類",
    items: [
      ["木須肉", "Mu Shu Pork", "16.25"],
      ["雪豆肉", "Roast Pork with Snow Peas", "16.25"],
      ["豆腐肉", "Roast Pork with Bean Cake", "16.25"],
      ["甜酸肉", "Sweet & Sour Pork", "16.25"],
      ["椒鹽豬肉", "Spicy Pork", "17.95", 1],
      ["京都肉", "Peking Pork", "17.95"],
      ["蕃茄肉", "Pork Tomatoes", "17.00"]
    ]
  },
  {
    id: "eggfoo", name: "Egg foo young", zh: "蛋芙蓉",
    items: [
      ["什菜芙蓉", "Vegetable Egg Foo Young", "12.45"],
      ["叉燒芙蓉", "BBQ Pork Egg Foo Young", "15.25"],
      ["雞芙蓉", "Chicken Egg Foo Young", "15.25"],
      ["蝦芙蓉", "Shrimp Egg Foo Young", "15.25"]
    ]
  },
  {
    id: "sizzling", name: "Sizzling wor bar", zh: "鐵板類",
    items: [
      ["海鮮鐵板", "Seafood Wor Bar", "20.95"],
      ["什燴鐵板", "Sizzling Rice Wor Bar", "20.95"],
      ["士的球鐵板", "Sizzling Steak Cube", "20.95"],
      ["牛肉蝦球鐵板", "Sizzling Steak Hakew", "20.95"]
    ]
  },
  {
    id: "chopsuey", name: "Chop suey", zh: "什碎類",
    items: [
      ["九龍什碎", "Kowloon Chop Suey", "15.50"],
      ["什菜什碎", "Vegetable Chop Suey", "13.75"],
      ["豬肉什碎", "Roast Pork Chop Suey", "14.50"],
      ["雞什碎", "Chicken Chop Suey", "14.50"],
      ["牛肉什碎", "Beef Chop Suey", "14.50"],
      ["蝦什碎", "Shrimp Chop Suey", "14.95"]
    ]
  },
  {
    id: "vegetables", name: "Vegetables", zh: "蔬菜類",
    items: [
      ["宮保素菜", "Kung Pao Vegetables", "14.95", 1],
      ["炒什菜", "Vegetable Combo", "14.95"],
      ["蠔油西蘭", "Broccoli with Oyster Sauce", "14.95"],
      ["雪豆馬蹄", "Snow Peas with Water Chestnuts", "14.95"],
      ["芝麻豆腐", "Sesame Tofu", "14.95", 1],
      ["麻婆豆腐", "Mo Po Tofu", "14.95", 1]
    ]
  },
  {
    id: "claypot", name: "Clay pot", zh: "煲仔菜",
    items: [
      ["海鮮煲", "Combination Seafood Clay Pot", "20.95"],
      ["什燴煲", "Sum Shin Clay Pot", "20.95"],
      ["紅燒魚球煲", "Hong Shu Bean with Fish Filet in Clay Pot", "20.95"],
      ["啫啫雞煲", "Sizzling Chicken Clay Pot", "20.95"]
    ]
  },
  {
    id: "drinks", name: "Drinks", zh: "飲品",
    items: [
      ["", "Iced Tea", "4.75"],
      ["", "Hot Tea", "3.75"],
      ["", "Can Soda", "2.55"],
      ["", "House Wine (Blush, Chablis or Burgundy)", "6.95 glass"],
      ["", "Budweiser", "5.75"],
      ["", "Bud Light", "5.75"],
      ["", "Corona", "6.75"],
      ["", "Modelo", "6.75"],
      ["", "Tsingtao", "8.25"],
      ["", "Sapporo", "8.25"]
    ]
  }
];
