

function activateCounter(btn, price) {
  let container = btn.parentElement;
  let productBox = btn.closest(".box");
  let productName = productBox.querySelector("h3").innerText;

  // Replace button with counter UI
  container.innerHTML = `
    <div class="counter">
      <button onclick="decrease(this, '${productName}', ${price})">-</button>
      <span class="count">1</span>
      <button onclick="increase(this, '${productName}', ${price})">+</button>
    </div>
  `;

  let item = { product_name: productName, price: price, quantity: 1 };

  // Save to localStorage
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(x => x.product_name === productName);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(item);
  }
  localStorage.setItem("cart", JSON.stringify(cart));

  // Save/update in DB (🔥 use session, no user_name here)
  fetch("http://localhost:4000/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // 🔥 this sends cookies/session
    body: JSON.stringify({
      product_name: productName,
      price: price,
      quantity: existing ? existing.quantity : 1
    })
  })
  .then(res => res.text())
  .then(msg => console.log("✅ DB Response:", msg))
  .catch(err => console.error("❌ DB Error:", err));
}

function increase(btn, productName, price) {
  let counter = btn.parentElement.querySelector(".count");
  let count = parseInt(counter.innerText) + 1;
  counter.innerText = count;

  updateCart(productName, price, count);
}

function decrease(btn, productName, price) {
  let counter = btn.parentElement.querySelector(".count");
  let count = parseInt(counter.innerText) - 1;

  if (count <= 0) {
    btn.parentElement.parentElement.innerHTML =
      `<button class="btn" onclick="activateCounter(this, ${price})">ADD</button>`;
    removeFromCart(productName);
  } else {
    counter.innerText = count;
    updateCart(productName, price, count);
  }
}

function updateCart(productName, price, quantity) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = cart.find(x => x.product_name === productName);
  if (item) {
    item.quantity = quantity;
  } else {
    cart.push({ product_name: productName, price, quantity });
  }
  localStorage.setItem("cart", JSON.stringify(cart));

  fetch("http://localhost:4000/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // 🔥 add session
    body: JSON.stringify({ product_name: productName, price, quantity })
  });
}
function removeFromCart(productName) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(item => item.product_name !== productName);
  localStorage.setItem("cart", JSON.stringify(cart));

  fetch("http://localhost:4000/cart", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // 🔥 so session is sent
    body: JSON.stringify({ product_name: productName })
  })
  .then(res => res.text())
  .then(msg => console.log("✅ DB Delete:", msg))
  .catch(err => console.error("❌ DB Delete Error:", err));
}

function goNext() {
  window.location.href = "./order.html"; // link to your next page
}
