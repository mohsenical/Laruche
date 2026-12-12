// همه‌ی اطلاعات منو اینجاست. برای افزودن محصول، یک آبجکت جدید به products اضافه کنید.
export const cafe = {
  name: "LARUCHE",
  tagline: "گرمای چوب , عطر قهوه , شیرینی عسل",
  about:
    "LARUCHE دنیایی از طعم‌ها و لحظه‌های دلنشین است؛ جایی که با مجموعه‌ای متنوع از نوشیدنی‌های گرم و سرد، قهوه‌های خوش‌عطر، ماکتل‌ها، شیک‌ها، فست فود ها , اسموتی‌ها، کیک‌ها، دسرها و خوراکی‌های خوشمزه، تجربه‌ای متفاوت از طعم و آرامش را برای شما خلق می‌کنیم. ما در LARUCHE باور داریم که هر فنجان قهوه و هر طعم تازه می‌تواند بهانه‌ای برای ساختن خاطره‌ای زیبا باشد. هدف ما فراهم کردن فضایی دلنشین برای لذت بردن از لحظات ساده و خاص زندگی شماست.",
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
    id: "1",
    category: "hot",
    name: "موکا",
    price: 260000,
    rating: 5,
    description: "ترکیبی جذاب از قهوه و شکلات.",
    details: "اسپرسو با دانه‌های ۱۰۰٪ عربیکا، شیر بخار داده شده و شکلات غلیظ.",
    ingredients: ["اسپرسو", "شیر", "شکلات"],
    image: "/images/products/images.jpg"
  },
  {
    id: "2",
    category: "hot",
    name: "لاته",
    price: 220000,
    rating: 5,
    description: "قهوه‌ای ملایم با بافتی کرمی.",
    details: "ترکیب اسپرسو تازه با شیر بخار داده شده و لایه‌ای لطیف از فوم شیر.",
    ingredients: ["اسپرسو", "شیر", "فوم شیر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "3",
    category: "hot",
    name: "کاپوچینو",
    price: 210000,
    rating: 5,
    description: "قهوه‌ای کلاسیک با فوم شیر.",
    details: "اسپرسو دوبل همراه با شیر بخار داده شده و فوم غلیظ شیر.",
    ingredients: ["اسپرسو", "شیر", "فوم شیر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "4",
    category: "cold",
    name: "آیس لاته",
    price: 230000,
    rating: 5,
    description: "لاته خنک و دلچسب.",
    details: "اسپرسو تازه ترکیب شده با شیر سرد و یخ.",
    ingredients: ["اسپرسو", "شیر", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "5",
    category: "cold",
    name: "آیس موکا",
    price: 270000,
    rating: 5,
    description: "ترکیب خنک قهوه و شکلات.",
    details: "اسپرسو، شکلات و شیر سرد همراه با یخ.",
    ingredients: ["اسپرسو", "شکلات", "شیر", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "6",
    category: "cold",
    name: "آیس آمریکانو",
    price: 190000,
    rating: 4,
    description: "قهوه‌ای خنک و پرانرژی.",
    details: "اسپرسو دوبل ترکیب شده با آب سرد و یخ.",
    ingredients: ["اسپرسو", "آب", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "7",
    category: "food",
    name: "برگر مخصوص",
    price: 420000,
    rating: 5,
    description: "برگر خوشمزه با گوشت تازه.",
    details: "برگر گوشت گریل شده همراه با پنیر، کاهو، گوجه و سس مخصوص.",
    ingredients: ["گوشت", "پنیر", "کاهو", "گوجه", "نان برگر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "8",
    category: "food",
    name: "پیتزا پپرونی",
    price: 450000,
    rating: 5,
    description: "پیتزای کلاسیک با پپرونی و پنیر.",
    details: "خمیر مخصوص با سس گوجه، پنیر موزارلا و پپرونی.",
    ingredients: ["خمیر پیتزا", "پپرونی", "پنیر", "سس گوجه"],
    image: "/images/products/images.jpg"
  },
  {
    id: "9",
    category: "food",
    name: "سیب زمینی ویژه",
    price: 190000,
    rating: 4,
    description: "سیب زمینی سرخ شده با سس مخصوص.",
    details: "سیب زمینی ترد همراه با پنیر و سس مخصوص.",
    ingredients: ["سیب زمینی", "پنیر", "سس مخصوص"],
    image: "/images/products/images.jpg"
  },
  {
    id: "10",
    category: "cake",
    name: "چیزکیک",
    price: 240000,
    rating: 5,
    description: "چیزکیک لطیف با طعم خامه‌ای.",
    details: "کیک پنیر خامه‌ای با پایه بیسکویتی و سس میوه.",
    ingredients: ["پنیر خامه‌ای", "بیسکویت", "خامه", "شکر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "11",
    category: "cake",
    name: "کیک شکلاتی",
    price: 220000,
    rating: 5,
    description: "کیکی نرم با شکلات غلیظ.",
    details: "کیک شکلاتی چند لایه با گاناش شکلات و خامه.",
    ingredients: ["آرد", "تخم مرغ", "شکلات", "خامه"],
    image: "/images/products/images.jpg"
  },
  {
    id: "12",
    category: "cake",
    name: "تیرامیسو",
    price: 250000,
    rating: 5,
    description: "دسر ایتالیایی با عطر قهوه.",
    details: "لایه‌های بیسکویت آغشته به قهوه و کرم ماسکارپونه.",
    ingredients: ["قهوه", "ماسکارپونه", "بیسکویت", "کاکائو"],
    image: "/images/products/images.jpg"
  },
  {
    id: "13",
    category: "icecream",
    name: "بستنی شکلاتی",
    price: 180000,
    rating: 5,
    description: "بستنی خامه‌ای با طعم شکلات.",
    details: "بستنی دست‌ساز با شکلات و تکه‌های شکلات تلخ.",
    ingredients: ["شیر", "خامه", "شکلات", "شکر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "14",
    category: "icecream",
    name: "آب پرتقال طبیعی",
    price: 160000,
    rating: 5,
    description: "آب پرتقال تازه و طبیعی.",
    details: "آب پرتقال تازه گرفته شده بدون افزودنی.",
    ingredients: ["پرتقال تازه"],
    image: "/images/products/images.jpg"
  },
  {
    id: "15",
    category: "icecream",
    name: "بستنی وانیلی",
    price: 170000,
    rating: 4,
    description: "بستنی وانیلی با بافتی لطیف.",
    details: "بستنی خامه‌ای با عطر وانیل طبیعی.",
    ingredients: ["شیر", "خامه", "وانیل", "شکر"],
    image: "/images/products/images.jpg"
  },
  {
    id: "16",
    category: "mocktail",
    name: "موهیتو",
    price: 210000,
    rating: 5,
    description: "نوشیدنی خنک با نعناع و لیمو.",
    details: "ترکیب لیموترش تازه، برگ نعناع، سودا و یخ.",
    ingredients: ["لیمو", "نعناع", "سودا", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "17",
    category: "mocktail",
    name: "بلو هاوایی",
    price: 250000,
    rating: 5,
    description: "نوشیدنی استوایی با رنگ آبی.",
    details: "ترکیبی از آب آناناس، سیروپ بلو کاراسائو بدون الکل و یخ.",
    ingredients: ["آناناس", "سیروپ بلو کاراسائو", "یخ"],
    image: "/images/products/images.jpg"
  },
  {
    id: "18",
    category: "shake",
    name: "شیک نوتلا",
    price: 280000,
    rating: 5,
    description: "شیک شکلاتی غلیظ و خوشمزه.",
    details: "ترکیب بستنی وانیلی، شیر و شکلات نوتلا.",
    ingredients: ["شیر", "بستنی", "نوتلا"],
    image: "/images/products/images.jpg"
  },
  {
    id: "19",
    category: "shake",
    name: "شیک توت فرنگی",
    price: 250000,
    rating: 5,
    description: "شیک میوه‌ای با طعم توت فرنگی.",
    details: "توت فرنگی تازه ترکیب شده با شیر و بستنی.",
    ingredients: ["توت فرنگی", "شیر", "بستنی"],
    image: "/images/products/images.jpg"
  },
  {
    id: "20",
    category: "smoothie",
    name: "اسموتی انبه",
    price: 240000,
    rating: 5,
    description: "اسموتی استوایی با طعم انبه.",
    details: "انبه تازه میکس شده با یخ و آبمیوه طبیعی.",
    ingredients: ["انبه", "یخ", "آب پرتقال"],
    image: "/images/products/images.jpg"
  },
  {
    id: "21",
    category: "smoothie",
    name: "اسموتی توت فرنگی",
    price: 230000,
    rating: 5,
    description: "اسموتی خنک با توت فرنگی تازه.",
    details: "توت فرنگی تازه میکس شده با موز و یخ.",
    ingredients: ["توت فرنگی", "موز", "یخ"],
    image: "/images/products/images.jpg"
  }
];


// [
//   {
//     id: "latte",
//     category: "hot",
//     name: "کافه لاته", price: 95000,
//     rating: 4,
//     description: "اسپرسو با شیر بخارداده و فوم نرم.",
//     details: "ترکیب نرم اسپرسو و شیر با لته‌آرت دست‌ساز.",
//     ingredients: ["اسپرسو", "شیر", "فوم شیر"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "hot-chocolate",
//     category: "hot",
//     name: "هات چاکلت",
//     price: 90000,
//     rating: 5,
//     description: "شکلات تلخ غلیظ با خامه.",
//     details: "شکلات بلژیکی ذوب‌شده با شیر داغ و خامه‌ی تازه.",
//     ingredients: ["شکلات تلخ", "شیر", "خامه"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "iced-latte",
//     category: "cold",
//     name: "آیس لاته",
//     price: 105000,
//     rating: 4,
//     description: "لاته‌ی خنک با یخ فراوان.",
//     details: "اسپرسو دوبل، شیر سرد و یخ؛ ایده‌آل برای روزهای گرم.",
//     ingredients: ["اسپرسو", "شیر", "یخ"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "lemonade",
//     category: "cold",
//     name: "لیموناد عسلی",
//     price: 80000,
//     rating: 4,
//     description: "لیمو تازه با عسل طبیعی و نعناع.",
//     details: "لیموناد خانگی شیرین‌شده با عسل، سرو با یخ و نعناع.",
//     ingredients: ["لیمو", "عسل", "نعناع"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "cold-brew",
//     category: "cold",
//     name: "کلد برو",
//     price: 98000,
//     rating: 5,
//     description: "قهوه‌ی دم‌شده‌ی سرد ۱۸ ساعته.",
//     details: "عصاره‌گیری سرد با طعم نرم و اسیدیته‌ی کم.",
//     ingredients: ["قهوه", "آب سرد", "یخ"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "club-sandwich",
//     category: "food",
//     name: "کلاب ساندویچ",
//     price: 185000,
//     rating: 4,
//     description: "مرغ گریل، پنیر و سبزیجات تازه.",
//     details: "سه لایه نان تست با سینه‌ی مرغ گریل، پنیر چدار و سس مخصوص.",
//     ingredients: ["نان تست", "مرغ", "پنیر", "کاهو"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "pancake",
//     category: "food",
//     name: "پنکیک عسل",
//     price: 150000,
//     rating: 5,
//     description: "پنکیک‌های پفی با عسل و موز.",
//     details: "سه پنکیک نرم با عسل، موز و کره.",
//     ingredients: ["آرد", "تخم‌مرغ", "عسل", "موز"],
//     image: "/images/products/images.jpg"
//   },
//   {
//     id: "cheesecake",
//     category: "food",
//     name: "چیزکیک",
//     price: 130000,
//     rating: 4,
//     description: "چیزکیک نیویورکی با سس توت‌فرنگی.",
//     details: "کرم پنیر غنی روی پایه‌ی بیسکویتی.",
//     ingredients: ["پنیر خامه‌ای", "بیسکویت", "توت‌فرنگی"],
//     image: "/images/products/images.jpg"
//   },

// ]