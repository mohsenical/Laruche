// همه‌ی اطلاعات منو اینجاست. برای افزودن محصول، یک آبجکت جدید به products اضافه کنید.
export const cafe = {
  name: "LARUCHE",
  tagline: "گرمای چوب , عطر قهوه , شیرینی عسل",
  about:
    "لاروش کافه‌ای کوچک و دنج است که قهوه‌ی تازه‌دم، نوشیدنی‌های خنک و غذاهای خانگی را در فضایی گرم و مینیمال سرو می‌کند.",
  phone: "0914-166-9616",
  address: "اشنویه, پایین تر از دادگستری",
  hours: "همه‌روزه 11 صبح تا 12 شب",
  instagram: "https://instagram.com/laruche.patough",
  telegram: "https://t.me/laruche",
  dev: "https://mohsenical.vercel.app"
};

export const categories = [
  { id: "hot", title: "بار گرم", icon: "coffee" },
  { id: "cold", title: "بار سرد", icon: "cold" },
  { id: "food", title: "فست فود", icon: "food" },
  { id: "cake", title: "کیک و دسر", icon: "cake" },
  { id: "icecream", title: "بستنی و آب میوه", icon: "mocktail" },
  { id: "mocktail", title: "ماکتل", icon: "mocktail" },
  { id: "shake", title: "شیک ها", icon: "shake" },
  { id: "smoothie", title: "اسموتی ها", icon: "smoothie" },
];

export const products = [
  {
    id: "espresso",
    category: "hot",
    name: "اسپرسو",
    price: 65000,
    rating: 5,
    description: "شات تند و غلیظ از دانه‌های عربیکا.",
    details: "اسپرسو با دانه‌های ۱۰۰٪ عربیکا، رست مدیوم و کرمای طلایی. مناسب شروع روز.",
    ingredients: ["قهوه عربیکا", "آب"],
    image: "/images/products/images.jpg"
  },
  {
    id: "latte",
    category: "hot",
    name: "کافه لاته", price: 95000,
    rating: 4,
    description: "اسپرسو با شیر بخارداده و فوم نرم.",
    details: "ترکیب نرم اسپرسو و شیر با لته‌آرت دست‌ساز.",
    ingredients: ["اسپرسو", "شیر", "فوم شیر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "hot-chocolate",
    category: "hot",
    name: "هات چاکلت",
    price: 90000,
    rating: 5,
    description: "شکلات تلخ غلیظ با خامه.",
    details: "شکلات بلژیکی ذوب‌شده با شیر داغ و خامه‌ی تازه.",
    ingredients: ["شکلات تلخ", "شیر", "خامه"],
    image: "/images/products/images.jpg"
  },
  {
    id: "iced-latte",
    category: "cold",
    name: "آیس لاته",
    price: 105000,
    rating: 4,
    description: "لاته‌ی خنک با یخ فراوان.",
    details: "اسپرسو دوبل، شیر سرد و یخ؛ ایده‌آل برای روزهای گرم.",
    ingredients: ["اسپرسو", "شیر", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "lemonade",
    category: "cold",
    name: "لیموناد عسلی",
    price: 80000,
    rating: 4,
    description: "لیمو تازه با عسل طبیعی و نعناع.",
    details: "لیموناد خانگی شیرین‌شده با عسل، سرو با یخ و نعناع.",
    ingredients: ["لیمو", "عسل", "نعناع"],
    image: "/images/products/images.jpg"
  },
  {
    id: "cold-brew",
    category: "cold",
    name: "کلد برو",
    price: 98000,
    rating: 5,
    description: "قهوه‌ی دم‌شده‌ی سرد ۱۸ ساعته.",
    details: "عصاره‌گیری سرد با طعم نرم و اسیدیته‌ی کم.",
    ingredients: ["قهوه", "آب سرد", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "club-sandwich",
    category: "food",
    name: "کلاب ساندویچ",
    price: 185000,
    rating: 4,
    description: "مرغ گریل، پنیر و سبزیجات تازه.",
    details: "سه لایه نان تست با سینه‌ی مرغ گریل، پنیر چدار و سس مخصوص.",
    ingredients: ["نان تست", "مرغ", "پنیر", "کاهو"],
    image: "/images/products/images.jpg"
  },
  {
    id: "pancake",
    category: "food",
    name: "پنکیک عسل",
    price: 150000,
    rating: 5,
    description: "پنکیک‌های پفی با عسل و موز.",
    details: "سه پنکیک نرم با عسل، موز و کره.",
    ingredients: ["آرد", "تخم‌مرغ", "عسل", "موز"],
    image: "/images/products/images.jpg"
  },
  {
    id: "cheesecake",
    category: "food",
    name: "چیزکیک",
    price: 130000,
    rating: 4,
    description: "چیزکیک نیویورکی با سس توت‌فرنگی.",
    details: "کرم پنیر غنی روی پایه‌ی بیسکویتی.",
    ingredients: ["پنیر خامه‌ای", "بیسکویت", "توت‌فرنگی"],
    image: "/images/products/images.jpg"
  },
];
