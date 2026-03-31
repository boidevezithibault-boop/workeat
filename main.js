/* ===== DATA ===== */
const DISHES = {
  gainz: {
    name: "The Gainz Burger", cat: "Burger", menu: "Bulk", price: 10.80,
    img: "https://i.ibb.co/tP2VS0x0/Plat-1.png",
    macros: { prot: 65, kcal: 750, lip: 32 },
    ingredients: "Bun complet artisanal, double steak haché 5% MG grillé (2×100g), œuf au plat, 30g chèvre frais, roquette, tomate fraîche, oignon rouge, guacamole maison, moutarde à l'ancienne."
  },
  salmonsweet: {
    name: "Salmon & Sweet Potato", cat: "Bowl", menu: "Bulk", price: 10.50,
    img: "https://i.ibb.co/FLGgxbNV/Plat-2.png",
    macros: { prot: 58, kcal: 720, lip: 30 },
    ingredients: "200g saumon rôti mariné, 180g patate douce rôtie, 80g haricots noirs, 2 œufs durs, épinards frais, vinaigrette citron-moutarde maison."
  },
  beefquinoa: {
    name: "Beef & Quinoa Max", cat: "Bowl", menu: "Bulk", price: 9.80,
    img: "https://i.ibb.co/8gzpPVSc/Plat-3.png",
    macros: { prot: 62, kcal: 700, lip: 18 },
    ingredients: "200g bœuf haché 5% MG, 180g quinoa cuit, 80g pois chiches rôtis épicés, tomates cerises, fromage blanc 0%, menthe fraîche."
  },
  chickenmass: {
    name: "Chicken Mass Wrap", cat: "Wrap", menu: "Bulk", price: 9.90,
    img: "https://i.ibb.co/k6XKv3Wx/Plat-4.png",
    macros: { prot: 52, kcal: 680 },
    ingredients: "Wrap farine complète (30cm), 180g poulet grillé mariné teriyaki, 80g riz basmati, ½ avocat, cheddar allégé 20g, salade, tomate, sauce sriracha-yaourt grec."
  },
  tunaegg: {
    name: "Tuna & Egg Power Wrap", cat: "Wrap", menu: "Bulk", price: 10.20,
    img: "https://i.ibb.co/JW3Ppm2v/Plat-5.png",
    macros: { prot: 55, kcal: 650 },
    ingredients: "Wrap farine complète (30cm), 150g thon albacore naturel, 2 œufs durs écrasés, 80g lentilles corail, épinards, cornichons, oignon rouge, sauce citron-aneth-fromage frais 0%."
  },
  leanbur: {
    name: "The Lean Burger", cat: "Burger", menu: "Lean", price: 9.50,
    img: "https://i.ibb.co/tptTwQVQ/Plat-14bis.png",
    macros: { prot: 44, kcal: 420, lip: 14 },
    ingredients: "Bun sarrasin fin, 180g steak dinde haché maigre grillé, ¼ avocat écrasé, tomate fraîche, salade verte, oignon rouge, moutarde à l'ancienne, citron."
  },
  chickenshred: {
    name: "Chicken Shred Bowl", cat: "Bowl", menu: "Lean", price: 8.90,
    img: "https://i.ibb.co/QjpRCxNS/Plat-6.png",
    macros: { prot: 45, kcal: 380, fibres: 8 },
    ingredients: "200g poulet grillé effiloché, 200g riz de chou-fleur sauté, brocoli, courgette, poivron grillés, sauce yaourt 0%, herbes fraîches, citron."
  },
  asiandetox: {
    name: "Asian Detox Bowl", cat: "Bowl", menu: "Lean", price: 9.40,
    img: "https://i.ibb.co/m55XLm6v/Plat-7.png",
    macros: { prot: 43, kcal: 300, fibres: 8 },
    ingredients: "200g cabillaud cuit vapeur, 150g haricots mungo germés, concombre, radis, carotte julienne, algues wakamé, sésame noir, citron vert, sauce tamari-gingembre sans sucre."
  },
  turkeylean: {
    name: "Turkey Lean Wrap", cat: "Wrap", menu: "Lean", price: 8.70,
    img: "https://i.ibb.co/TMqxZSgv/Plat-8.png",
    macros: { prot: 42, kcal: 290, fibres: 5 },
    ingredients: "Grandes feuilles laitue iceberg, 200g dinde hachée maigre, salsa tomate-mangue maison, jalapeño, coriandre, citron vert."
  },
  kalecaesar: {
    name: "Kale Caesar Wrap", cat: "Wrap", menu: "Lean", price: 9.00,
    img: "https://i.ibb.co/4w7D9srt/Plat-9.png",
    macros: { prot: 46, kcal: 350, fibres: 7 },
    ingredients: "Wrap farine complète fin, 190g blanc de poulet grillé tranché, kale massé, parmesan 15g, sauce caesar allégée."
  },
  balance: {
    name: "The Balance Burger", cat: "Burger", menu: "Hybrid", price: 10.20,
    img: "https://i.ibb.co/vCWLWN5v/Plat-10.png",
    macros: { prot: 42, kcal: 560, fibres: 7 },
    ingredients: "Bun complet aux graines, 170g filet de poulet grillé, 1 œuf poché, ¼ avocat, tomate confite, roquette, sauce miso-miel-citron."
  },
  pokesaumon: {
    name: "Poke Saumon", cat: "Bowl", menu: "Hybrid", price: 10.20,
    img: "https://i.ibb.co/1Jq91GyC/Plat-11.png",
    macros: { prot: 36, kcal: 540, lip: 22 },
    ingredients: "150g saumon mariné soja-sésame, 150g riz sushi complet, mangue, edamame, avocat, radis, algues wakamé, sauce ponzu."
  },
  originalbowl: {
    name: "The Original Bowl", cat: "Bowl", menu: "Hybrid", price: 9.70,
    img: "https://i.ibb.co/G4Kp1Xcb/Plat-12.png",
    macros: { prot: 38, kcal: 520, fibres: 10 },
    ingredients: "160g poulet grillé, 150g quinoa cuit, légumes rôtis de saison, 60g pois chiches, graines de courge, sauce tahini-citron."
  },
  mediterranean: {
    name: "Mediterranean Wrap", cat: "Wrap", menu: "Hybrid", price: 9.90,
    img: "https://i.ibb.co/jPSRYcDH/Plat-13.png",
    macros: { prot: 32, kcal: 550, fibres: 12 },
    ingredients: "Wrap farine complète, 4 falafels maison, taboulé persil-boulgour, feta allégée, tomates, concombre, paprika fumé, houmous."
  },
  troutbeet: {
    name: "Trout & Beet Wrap", cat: "Wrap", menu: "Hybrid", price: 9.60,
    img: "https://i.ibb.co/zhHcBL5F/Plat-14.png",
    macros: { prot: 30, kcal: 480, fibres: 6 },
    ingredients: "Wrap farine complète, 140g truite fumée effilochée, betterave marinée, concombre, fromage frais léger, câpres, aneth, citron."
  },
  cookie: {
    name: "Protein Cookie", cat: "Dessert", menu: "Desserts", price: 2.90,
    img: "https://i.ibb.co/Gf98245J/Firefly-Flux-Close-up-food-photography-of-a-thick-rustic-oat-protein-cookie-on-dark-parchment-pap-8.png",
    macros: { prot: 18, kcal: 274, glu: 28 },
    ingredients: "Flocons d'avoine, beurre de cacahuète naturel, whey chocolat, pépites de cacao 70%, œuf, vanille."
  },
  mugcake: {
    name: "Mug Cake Protéiné", cat: "Dessert", menu: "Desserts", price: 3.90,
    img: "https://i.ibb.co/fznGhYM3/Firefly-Close-up-food-photography-of-a-chocolate-protein-mug-cake-in-a-black-ceramic-mug-pea-651816.png",
    macros: { prot: 26, kcal: 318, glu: 32 },
    ingredients: "Whey chocolat, flocons d'avoine, œuf entier, lait d'avoine, levure chimique. Cœur coulant beurre de cacahuète."
  },
  skyr: {
    name: "Skyr Crunch Bowl", cat: "Dessert", menu: "Desserts", price: 3.50,
    img: "https://i.ibb.co/jP0wx7WR/Firefly-Close-up-overhead-food-photography-of-a-white-ceramic-bowl-with-vanilla-skyr-homemad-288389.png",
    macros: { prot: 22, kcal: 296, glu: 36 },
    ingredients: "Skyr vanille, granola maison, myrtilles fraîches, amandes effilées, filet de miel."
  },
  banana: {
    name: "Banana Soft Serve", cat: "Dessert", menu: "Desserts", price: 3.50,
    img: "https://i.ibb.co/dwFMyjLC/Firefly-Flux-Close-up-food-photography-of-a-frozen-banana-soft-serve-in-a-black-bowl-topped-with-64.png",
    macros: { prot: 14, kcal: 268, glu: 44 },
    ingredients: "Banane congelée mixée, skyr nature, vanille naturelle, granola crunch maison, éclats de cacao cru."
  }
};

/* ===== LOGIQUE PANIER & MODALE ===== */
let cart = [];

function addToCart(id) {
  const dish = DISHES[id];
  if (!dish) return;
  const existing = cart.find(i => i.id === id);
  if (existing) { existing.qty++; }
  else { cart.push({ id, qty: 1, ...dish }); }
  updateCart();
  showCartFeedback();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
  renderCartItems();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.querySelectorAll('.cart-total-val').forEach(el => el.textContent = total.toFixed(2) + ' €');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty">Votre panier est vide</div>';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} €</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `).join('');
}

function showCartFeedback() {
  const btn = document.querySelector('.modal-add-btn');
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Ajouté au panier';
    btn.style.background = 'var(--green)';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; }, 1500);
  }
}

function openCart() {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('open');
}

function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('open');
}

function openModal(id) {
  const d = DISHES[id];
  if (!d) return;
  document.getElementById('modalImg').src = d.img;
  document.getElementById('modalName').textContent = d.name;
  document.getElementById('modalPrice').textContent = d.price.toFixed(2) + ' €';
  document.getElementById('modalIngredients').textContent = d.ingredients;
  document.getElementById('modalAddBtn').onclick = () => addToCart(id);
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== INITIALISATION & FORCE UPDATE ===== */
document.addEventListener('DOMContentLoaded', () => {
  // --- MISE À JOUR DE L'ACCUEIL ---
  // On force l'image du "Plat à la une" avec la nouvelle photo du Gainz Burger
  const featuredImg = document.getElementById('featured-img') || document.querySelector('.hero-image img');
  if (featuredImg) {
    featuredImg.src = DISHES.gainz.img;
  }

  // Navigation mobile
  const burger = document.getElementById('navBurger');
  const mobile = document.getElementById('navMobile');
  if (burger && mobile) {
    burger.addEventListener('click', () => mobile.classList.toggle('open'));
  }
  
  updateCart();
});