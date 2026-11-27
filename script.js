const products = [
  { id: 1, name: "AeroPulse Runner", category: "running", price: 4999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", desc: "Ultra-lightweight carbon-plated road trainer." },
  { id: 2, name: "Urban Court Low", category: "casual", price: 3499, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80", desc: "Classic everyday canvas & suede street sneaker." },
  { id: 3, name: "Kensington Brogue", category: "formal", price: 6499, image: "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=600&q=80", desc: "Hand-burnished tan leather brogue with Goodyear welt sole." },
  { id: 4, name: "CloudGlide Knit", category: "running", price: 4299, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=600&q=80", desc: "Breathable knit upper designed for daily distance." },
  { id: 5, name: "Retro High-Top", category: "casual", price: 5199, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80", desc: "Heritage basketball silhouette with padded collar." },
  { id: 6, name: "Milan Penny Loafer", category: "formal", price: 5799, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80", desc: "Hand-stitched slip-on loafer for office & evening." }
];

let cart = [];

function renderProducts(category = "all") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  grid.innerHTML = filtered.map(product => `
    <article class="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div class="relative h-64 bg-stone-100 overflow-hidden">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover product-image" />
          <span class="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold uppercase">${product.category}</span>
        </div>
        <div class="p-6">
          <div class="flex justify-between items-start mb-2 gap-3">
            <h3 class="text-lg font-bold">${product.name}</h3>
            <span class="text-lg font-extrabold text-orange-600">₹${product.price.toLocaleString("en-IN")}</span>
          </div>
          <p class="text-sm text-stone-500">${product.desc}</p>
        </div>
      </div>
      <div class="px-6 pb-6"><button onclick="addToCart(${product.id})" class="w-full py-3 bg-stone-900 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl">Add to Cart</button></div>
    </article>`).join("");
}

function filterProducts(category) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active-filter", btn.dataset.cat === category);
  });
  renderProducts(category);
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!countEl || !itemsEl || !totalEl) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  countEl.textContent = totalQty;
  totalEl.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;
  if (!cart.length) {
    itemsEl.innerHTML = '<p class="text-stone-500 text-sm">Your cart is empty.</p>';
    return;
  }
  itemsEl.innerHTML = cart.map(item => `
    <div class="flex items-center justify-between border-b border-stone-100 pb-3">
      <div class="flex items-center gap-3">
        <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-lg object-cover" />
        <div><h4 class="font-semibold text-sm">${item.name}</h4><p class="text-xs text-stone-500">₹${item.price.toLocaleString("en-IN")} × ${item.qty}</p></div>
      </div>
      <button onclick="removeFromCart(${item.id})" class="text-xs text-red-600 hover:underline">Remove</button>
    </div>`).join("");
}

function toggleCart() {
  document.getElementById("cart-modal")?.classList.toggle("hidden");
}

function checkout() {
  if (!cart.length) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your order! Your footwear is on the way.");
  cart = [];
  updateCartUI();
  toggleCart();
}

document.addEventListener("DOMContentLoaded", () => renderProducts());
