// Responsive Navbar Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.navbar ul');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Persistent Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];
updateCartCount();

// Add to Cart
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('.product');
    const name = product.dataset.name;
    const price = product.dataset.price;
    const image = product.dataset.image;

    cart.push({ name, price, image });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} added to cart`);
  });
});

// Update Cart Count
function updateCartCount() {
  const cartDisplay = document.getElementById('cart-count');
  if (cartDisplay) cartDisplay.textContent = cart.length;
}

// Notification
function showNotification(message) {
  let note = document.createElement('div');
  note.className = 'notification';
  note.textContent = message;
  document.body.appendChild(note);
  setTimeout(() => {
    note.classList.add('fade');
    setTimeout(() => note.remove(), 500);
  }, 1500);
}

// Cart Page
const cartItemsList = document.getElementById('cart-items');
if (cartItemsList) {
  if (cart.length === 0) {
    document.getElementById('empty-msg').style.display = 'block';
  } else {
    document.getElementById('empty-msg').style.display = 'none';
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-img">
          <span>${item.name} - $${item.price}</span>
        </div>
      `;
      const removeBtn = document.createElement('button');
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener('click', () => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        location.reload();
      });
      li.appendChild(removeBtn);
      cartItemsList.appendChild(li);
    });
  }
}

// Checkout Page
const checkoutList = document.getElementById('checkout-items');
if (checkoutList) {
  if (cart.length === 0) {
    checkoutList.innerHTML = "<p>Your cart is empty. Please add items before checkout.</p>";
  } else {
    let total = 0;
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-img">
        <span>${item.name} - $${item.price}</span>
      `;
      checkoutList.appendChild(li);
      total += parseFloat(item.price);
    });
    document.getElementById('total-price').textContent = `Total: $${total}`;
  }

  document.getElementById('place-order').addEventListener('click', () => {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    window.location.href = "confirmation.html";
  });
}