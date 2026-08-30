// Product data with images for ShopSphere
const Products = [
  // Electronics
  {
    id: 1,
    category_id: 1,
    name: "Wireless Headphones",
    description:
      "Premium over-ear wireless headphones with active noise cancellation for immersive listening and long commutes.",
    price: 129.99,
    stock: 25,
    image_url:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    category_id: 1,
    name: "Smart Watch",
    description:
      "Track workouts, notifications, and health metrics with a sleek AMOLED smartwatch built for daily performance.",
    price: 199.99,
    stock: 18,
    image_url:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    category_id: 10,
    name: "Bluetooth Speaker",
    description:
      "Portable wireless speaker delivering rich bass, room-filling sound, and a 12-hour battery for weekend adventures.",
    price: 89.99,
    stock: 26,
    image_url:
      "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    category_id: 1,
    name: "USB-C Fast Charger",
    description:
      "Compact fast charger with smart power delivery for phones, tablets, and other USB-C devices.",
    price: 24.5,
    stock: 55,
    image_url:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    category_id: 1,
    name: "Gaming Mouse",
    description:
      "Ergonomic gaming mouse with precision tracking, programmable buttons, and ultra-smooth control.",
    price: 49.99,
    stock: 32,
    image_url:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80",
  },
  // Fashion
  {
    id: 6,
    category_id: 2,
    name: "Cotton T-Shirt",
    description:
      "Breathable everyday cotton tee with a relaxed fit and classic look that works for casual styling.",
    price: 24.99,
    stock: 50,
    image_url:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    category_id: 2,
    name: "Leather Backpack",
    description:
      "Stylish everyday backpack with roomy storage, comfortable straps, and durable modern finish.",
    price: 79.99,
    stock: 22,
    image_url:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    category_id: 2,
    name: "Classic Denim Jacket",
    description:
      "Lightweight layered jacket designed for everyday wear, weather-ready comfort, and timeless styling.",
    price: 94.99,
    stock: 17,
    image_url:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    category_id: 2,
    name: "Running Sneakers",
    description:
      "Comfortable sneakers built for daily movement, support, and long hours on the go.",
    price: 67.5,
    stock: 29,
    image_url:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    category_id: 2,
    name: "Wool Scarf",
    description:
      "Soft winter scarf in a neutral color that adds warmth and effortless layering to your outfit.",
    price: 18.99,
    stock: 40,
    image_url:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  // Home & Living
  {
    id: 11,
    category_id: 3,
    name: "Ceramic Coffee Mug",
    description:
      "Large ceramic mug for home or office use, designed for warm drinks and everyday comfort.",
    price: 16.5,
    stock: 40,
    image_url:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    category_id: 3,
    name: "Desk Lamp",
    description:
      "Minimal LED desk lamp with adjustable brightness and a clean design for focused workspaces.",
    price: 34.99,
    stock: 30,
    image_url:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 13,
    category_id: 3,
    name: "Air Fryer",
    description:
      "Compact countertop appliance for healthier, quicker meals with crisp results and easy cleanup.",
    price: 119.99,
    stock: 12,
    image_url:
      "https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 14,
    category_id: 3,
    name: "Storage Basket",
    description:
      "Woven storage basket that keeps shelves, rooms, and organizing spaces neat and stylish.",
    price: 22.99,
    stock: 34,
    image_url:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 15,
    category_id: 3,
    name: "Throw Blanket",
    description:
      "Soft knitted blanket with cozy texture for relaxing evenings, reading nooks, and bedroom styling.",
    price: 27.99,
    stock: 23,
    image_url:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
  },
  // Sports
  {
    id: 16,
    category_id: 4,
    name: "Yoga Mat",
    description:
      "Non-slip exercise mat for yoga, stretching, and core workouts with stable cushioning.",
    price: 39.99,
    stock: 35,
    image_url:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 17,
    category_id: 4,
    name: "Running Water Bottle",
    description:
      "Insulated stainless steel bottle that keeps drinks cool and supports active everyday routines.",
    price: 22.0,
    stock: 45,
    image_url:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 18,
    category_id: 4,
    name: "Resistance Bands",
    description:
      "Set of durable bands for strength, recovery, and full-body training at home or outdoors.",
    price: 19.99,
    stock: 41,
    image_url:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 19,
    category_id: 4,
    name: "Fitness Tracker",
    description:
      "Water-resistant tracker for steps, heart rate, sleep insights, and all-day movement goals.",
    price: 57.0,
    stock: 24,
    image_url:
      "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 20,
    category_id: 4,
    name: "Gym Gloves",
    description:
      "Comfortable gloves for weight training, grip support, and better control during workouts.",
    price: 26.5,
    stock: 28,
    image_url:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
  },
  // Books
  {
    id: 21,
    category_id: 5,
    name: "Python Programming Guide",
    description:
      "Comprehensive beginner-to-advanced Python learning book with practical examples and coding exercises.",
    price: 29.99,
    stock: 12,
    image_url:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 22,
    category_id: 5,
    name: "Business Strategy Workbook",
    description:
      "Action-oriented workbook that helps readers plan, prioritize, and execute effective strategies.",
    price: 18.99,
    stock: 15,
    image_url:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 23,
    category_id: 5,
    name: "Data Science Handbook",
    description:
      "A practical introduction to data analysis, visualization, and turning insights into action.",
    price: 35.99,
    stock: 14,
    image_url:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 24,
    category_id: 5,
    name: "Motivation Journal",
    description:
      "Guided notebook for daily reflection, goal setting, and building productive habits.",
    price: 12.75,
    stock: 20,
    image_url:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 25,
    category_id: 5,
    name: "Novel Collection",
    description:
      "A curated mix of bestselling fiction and character-driven stories for immersive reading time.",
    price: 21.99,
    stock: 19,
    image_url:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  },
  // Beauty
  {
    id: 26,
    category_id: 6,
    name: "Vitamin C Serum",
    description:
      "Brightening skincare serum designed to support radiant, hydrated, and healthy-looking skin.",
    price: 31.5,
    stock: 27,
    image_url:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 27,
    category_id: 6,
    name: "Hydrating Face Cream",
    description:
      "Lightweight moisturizer with aloe and hyaluronic acid for soft, balanced hydration.",
    price: 26.75,
    stock: 33,
    image_url:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 28,
    category_id: 6,
    name: "Makeup Brush Set",
    description:
      "Professional brush set for blending, detailing, and achieving a smooth, polished finish.",
    price: 28.99,
    stock: 21,
    image_url:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 29,
    category_id: 6,
    name: "Rosewater Toner",
    description:
      "Refreshing facial toner for hydration, balance, and a clean, revitalized skincare routine.",
    price: 23.95,
    stock: 31,
    image_url:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 30,
    category_id: 6,
    name: "Lip Balm Trio",
    description:
      "Hydrating lip balm set with natural oils and vitamins for soft, nourished lips all day.",
    price: 14.49,
    stock: 38,
    image_url:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
  },
  // Groceries
  {
    id: 31,
    category_id: 7,
    name: "Organic Rice Pack",
    description:
      "Premium quality rice for everyday meals, family dinners, and easy meal prep routines.",
    price: 14.99,
    stock: 60,
    image_url:
      "https://images.unsplash.com/photo-1604908556852-7f6f7f9b6c2f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 32,
    category_id: 7,
    name: "Fresh Fruit Basket",
    description:
      "Seasonal fruit selection packed for healthy snacking, breakfast, and vibrant daily nutrition.",
    price: 19.99,
    stock: 18,
    image_url:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 33,
    category_id: 7,
    name: "Olive Oil Bottle",
    description:
      "Cold-pressed olive oil for cooking, dressings, and flavor-rich meals with wholesome quality.",
    price: 16.49,
    stock: 52,
    image_url:
      "https://images.unsplash.com/photo-1474978528675-4a50a4508dc3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 34,
    category_id: 7,
    name: "Granola Mix",
    description:
      "Nutty breakfast mix with oats, seeds, and dried fruit for a crunchy, energizing start.",
    price: 11.5,
    stock: 63,
    image_url:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 35,
    category_id: 7,
    name: "Coconut Water Pack",
    description:
      "Refreshing coconut water pack for hydration, recovery, and naturally light daily refreshment.",
    price: 12.99,
    stock: 48,
    image_url:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
  },
];

export default Products;
