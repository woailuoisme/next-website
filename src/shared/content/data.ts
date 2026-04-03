import type {
  BrandContent,
  FaqEntry,
  MenuCategory,
  MenuEditSnapshot,
  MenuItem,
  Recommendation,
} from "@/shared/types";

export const categories: MenuCategory[] = [
  {
    id: "signature",
    label: { zh: "主打套餐", en: "Signature Sets" },
    order: 1,
    highlighted: true,
  },
  {
    id: "home-style",
    label: { zh: "家常快火", en: "Home-style" },
    order: 2,
  },
  {
    id: "light",
    label: { zh: "健康轻食", en: "Healthy Light" },
    order: 3,
  },
  {
    id: "soup",
    label: { zh: "暖汤下饭", en: "Hot Soups" },
    order: 4,
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "classic-braised-pork",
    slug: "classic-braised-pork",
    name: { zh: "招牌红烧肉便当", en: "Classic Braised Pork Bento" },
    description: {
      zh: "精选五花肉，慢火慢炖，入口即化，搭配时令时蔬和香软米饭，随时享受妈妈的味道。",
      en: "Slow-cooked pork belly that melts in your mouth, served with seasonal vegetables and fluffy rice.",
    },
    categoryId: "signature",
    price: 32,
    available: true,
    stock: 15,
    featured: true,
    ingredients: [
      { zh: "黑猪五花肉", en: "Premium pork belly" },
      { zh: "东北五常大米", en: "Wuchang rice" },
      { zh: "时令青菜", en: "Seasonal greens" },
    ],
    tags: ["popular", "comfort-food"],
    customizationOptions: [
      { zh: "加热60秒(推荐)", en: "Heat 60s (Recommended)" },
      { zh: "冷鲜带走", en: "Takeaway Cold" },
    ],
    servingNotes: {
      zh: "大功率微波炉加热60秒即可恢复最佳口感。",
      en: "Restores perfect texture after 60 seconds in our smart microwave.",
    },
  },
  // Add other items here or use a smaller set for now and then expand.
  // Actually I should migrate all items to keep it functional.
  {
    id: "spicy-chicken-bento",
    slug: "spicy-chicken-bento",
    name: { zh: "川香辣子鸡便当", en: "Spicy Chicken Bento" },
    description: {
      zh: "地道川味，麻辣鲜香，搭配清爽解腻的凉拌裙带菜和玉米粒。",
      en: "Authentic Sichuan flavor, spicy and aromatic, paired with refreshing wakame salad and corn.",
    },
    categoryId: "home-style",
    price: 28,
    available: true,
    stock: 8,
    featured: true,
    ingredients: [
      { zh: "无骨鸡腿肉", en: "Boneless chicken thigh" },
      { zh: "四川干辣椒", en: "Sichuan chili" },
      { zh: "裙带菜", en: "Wakame" },
    ],
    tags: ["spicy", "chef-pick"],
    customizationOptions: [
      { zh: "加热60秒(推荐)", en: "Heat 60s (Recommended)" },
      { zh: "冷鲜带走", en: "Takeaway Cold" },
    ],
    servingNotes: {
      zh: "适合无辣不欢的工作日午餐。",
      en: "Perfect for spicy food lovers during the workday.",
    },
  },
  {
    id: "beef-quinoa-bowl",
    slug: "beef-quinoa-bowl",
    name: { zh: "黑椒牛肉藜麦饭", en: "Black Pepper Beef & Quinoa" },
    description: {
      zh: "高蛋白低碳水配方，鲜嫩黑椒牛柳搭配健康藜麦和西兰花。",
      en: "High protein, low carb mix. Tender black pepper beef strips with healthy quinoa and broccoli.",
    },
    categoryId: "light",
    price: 36,
    available: true,
    stock: 12,
    featured: false,
    ingredients: [
      { zh: "牛柳", en: "Beef strips" },
      { zh: "三色藜麦", en: "Tricolor quinoa" },
      { zh: "西兰花", en: "Broccoli" },
    ],
    tags: ["high-protein", "healthy"],
    customizationOptions: [
      { zh: "加热50秒", en: "Heat 50s" },
      { zh: "冷鲜带走", en: "Takeaway Cold" },
    ],
    servingNotes: {
      zh: "健身减脂首选，饱腹不长胖。",
      en: "Best choice for fitness and low-carb diets.",
    },
  },
];

export const recommendations: Recommendation[] = [
  {
    id: "workday-energy",
    title: { zh: "打工人之光组合", en: "Worker's Energy Combo" },
    reason: {
      zh: "招牌红烧肉补充能量，搭配一口热鸡汤，抚慰打工人的疲惫。",
      en: "Signature braised pork for energy, paired with hot chicken soup to soothe exhaustion.",
    },
    itemIds: ["classic-braised-pork", "chicken-mushroom-soup"],
    context: "lunch-rush",
  },
];

export const faqEntries: FaqEntry[] = [
  {
    id: "how-to-order",
    question: { zh: "如何点餐和取餐？", en: "How do I order and pick up?" },
    answer: {
      zh: "您可以通过微信/支付宝小程序提前下单，或在售卖机屏幕选购。支付后会获得取餐二维码，在机器扫描口扫码后，机器会自动加热并在60秒后送出餐盒。",
      en: "Order ahead via mini-programs or on the machine's screen. Scan the QR code you receive at the machine, and it will automatically heat and dispense your meal in 60 seconds.",
    },
    order: 1,
    topic: "operation",
  },
];

export const brandContent: BrandContent = {
  id: "smart-vending",
  headline: {
    zh: "扫码取餐，自动加热，守护每一顿热饭",
    en: "Scan to pickup, auto-heat, warm meals always ready",
  },
  story: {
    zh: "我们重新定义了工作餐体验。通过冷藏柜保鲜与取餐时的全自动微波加热，无论加班多晚，您都能通过手机扫码，在 60 秒内享用一份新鲜热腾腾的盒饭。",
    en: "We redefined the working lunch experience. With cold storage preservation and fully automatic microwave heating at pickup, no matter how late you work, you can scan your phone and enjoy a fresh, piping hot bento in 60 seconds.",
  },
  highlights: [
    {
      zh: "手机小程序提前点餐，避免排队",
      en: "Order ahead on your mini-program to avoid lines.",
    },
    {
      zh: "2-8℃智能冷藏保鲜，安全卫生",
      en: "2-8℃ smart refrigeration for food safety and hygiene.",
    },
    {
      zh: "取餐自动触发微波加热，60秒出餐",
      en: "Auto-triggered microwave heating at pickup, ready in 60s.",
    },
  ],
  hours: { zh: "24 小时全天候营业", en: "24/7 Always Open" },
  location: {
    zh: "分布在各大核心写字楼、园区和交通枢纽大堂",
    en: "Located in the lobbies of major office buildings, tech parks, and transport hubs.",
  },
  serviceStyle: {
    zh: "手机点，现场扫，热着拿走吃",
    en: "Order on phone, scan locally, grab it hot.",
  },
  heroNote: {
    zh: "这是一款智能冷藏盒饭售卖机的产品体验展示网站。",
    en: "A showcase website for our Smart Refrigerated Bento Smart Meal Machine.",
  },
};

export const INITIAL_CONTENT: MenuEditSnapshot = {
  menu: menuItems,
  recommendations,
  brand: brandContent,
  faq: faqEntries,
};
