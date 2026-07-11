document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1,
      name: "First Light",
      origin: "Ethiopia — Yirgacheffe",
      notes: "Florals, lemon zest, black tea",
      roastLevel: 1,
      roastColor: "#e3a752",
      price: 18.5,
      photo:
        "https://images.unsplash.com/photo-1690983325192-a4c13c2e331d?fm=jpg&q=90&w=1400&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Copper Ridge",
      origin: "Colombia — Huila",
      notes: "Caramel, red apple, brown sugar",
      roastLevel: 3,
      roastColor: "#b97a3e",
      price: 16.0,
      photo:
        "https://images.unsplash.com/photo-1753837787691-84a06d715d24?fm=jpg&q=90&w=1400&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Deep Ember",
      origin: "Sumatra — Mandheling",
      notes: "Cedar, molasses, dried fig",
      roastLevel: 4,
      roastColor: "#8b5a34",
      price: 17.25,
      photo:
        "https://images.unsplash.com/photo-1690983325192-a4c13c2e331d?fm=jpg&q=90&w=1400&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Night Furnace",
      origin: "House Espresso Blend",
      notes: "Dark chocolate, toasted cedar",
      roastLevel: 5,
      roastColor: "#5a3722",
      price: 19.0,
      photo:
        "https://images.unsplash.com/photo-1753837787691-84a06d715d24?fm=jpg&q=90&w=1400&auto=format&fit=crop",
    },
  ];

  const cart = []; // { product, qty }

  // ---- Elements ----
  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCart = document.getElementById("empty-cart");
  const cartTotal = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");
  const cartCount = document.getElementById("cart-count");
  const cartToggle = document.getElementById("cart-toggle");
  const cartClose = document.getElementById("cart-close");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const toast = document.getElementById("toast");

  // ---- Render products ----
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="bag-art" style="--roast-color:${product.roastColor}; background-image:linear-gradient(160deg, ${product.roastColor}b3 0%, #1c1410e6 130%), url('${product.photo}')">
        <span class="bag-stamp">Megha</span>
      </div>
      <div class="product-origin">${product.origin}</div>
      <div class="product-name">${product.name}</div>
      <p class="product-notes">${product.notes}</p>
      <div class="roast-meter" aria-label="Roast level ${product.roastLevel} of 5">
        <span>ROAST</span>
        <div class="roast-bar"><i style="width:${(product.roastLevel / 5) * 100}%; background:${product.roastColor}"></i></div>
      </div>
      <div class="product-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <button class="add-btn" data-id="${product.id}">Add to Bag</button>
      </div>
    `;
    productList.appendChild(card);
  });

  // ---- Add to cart ----
  productList.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-btn")) {
      const id = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === id);
      addToCart(product);
      flashAdded(e.target);
      openCart();
    }
  });

  function flashAdded(btn) {
    const original = btn.textContent;
    btn.textContent = "Added ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("added");
    }, 900);
  }

  function addToCart(product) {
    const line = cart.find((l) => l.product.id === product.id);
    if (line) {
      line.qty += 1;
    } else {
      cart.push({ product, qty: 1 });
    }
    renderCart();
  }

  function changeQty(id, delta) {
    const line = cart.find((l) => l.product.id === id);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) {
      removeFromCart(id);
      return;
    }
    renderCart();
  }

  function removeFromCart(id) {
    const idx = cart.findIndex((l) => l.product.id === id);
    if (idx > -1) cart.splice(idx, 1);
    renderCart();
  }

  function renderCart() {
    cartItems.innerHTML = "";
    let totalPrice = 0;
    let totalQty = 0;

    if (cart.length > 0) {
      emptyCart.classList.add("hidden");
      cartTotal.classList.remove("hidden");

      cart.forEach((line) => {
        totalPrice += line.product.price * line.qty;
        totalQty += line.qty;

        const row = document.createElement("div");
        row.className = "cart-line";
        row.innerHTML = `
          <div>
            <div class="cart-line-name">${line.product.name}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-action="minus" data-id="${line.product.id}">−</button>
              <span>${line.qty}</span>
              <button class="qty-btn" data-action="plus" data-id="${line.product.id}">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div>$${(line.product.price * line.qty).toFixed(2)}</div>
            <button class="remove-btn" data-id="${line.product.id}">Remove</button>
          </div>
        `;
        cartItems.appendChild(row);
      });
    } else {
      emptyCart.classList.remove("hidden");
      cartTotal.classList.add("hidden");
    }

    totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    cartCount.textContent = totalQty;
  }

  cartItems.addEventListener("click", (e) => {
    const id = parseInt(e.target.getAttribute("data-id"));
    if (!id) return;
    if (e.target.classList.contains("qty-btn")) {
      const action = e.target.getAttribute("data-action");
      changeQty(id, action === "plus" ? 1 : -1);
    } else if (e.target.classList.contains("remove-btn")) {
      removeFromCart(id);
    }
  });

  // ---- Cart drawer open/close ----
  function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
  }
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
  }

  cartToggle.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // ---- Checkout ----
  checkoutBtn.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
    closeCart();
    showToast("Order placed — your roast is on its way.");
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }
});
