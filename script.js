// Scroll animation
const fadeElements = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  fadeElements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if (position < screenHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// Wishlist & Cart logic
const wishlistBtn = document.getElementById('wishlistBtn');
const cartBtn = document.getElementById('cartBtn');
const wishlistPopup = document.getElementById('wishlistPopup');
const cartPopup = document.getElementById('cartPopup');
const wishlistItems = document.getElementById('wishlistItems');
const cartItems = document.getElementById('cartItems');

const wishlist = [];
const cart = [];

wishlistBtn.addEventListener('click', () => openPopup('wishlistPopup'));
cartBtn.addEventListener('click', () => openPopup('cartPopup'));

function openPopup(id) {
  document.getElementById(id).style.display = 'flex';
}
function closePopup(id) {
  document.getElementById(id).style.display = 'none';
}

// Add to wishlist/cart buttons
document.querySelectorAll('.wishlist-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const product = e.target.closest('.product-card').dataset.name;
    if (!wishlist.includes(product)) {
      wishlist.push(product);
      updateList(wishlist, wishlistItems);
      btn.textContent = 'favorite'; // filled heart
    }
  });
});

document.querySelectorAll('.cart-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const product = e.target.closest('.product-card').dataset.name;
    cart.push(product);
    updateList(cart, cartItems);
  });
});

function updateList(list, container) {
  container.innerHTML = list.map(item => `<li>${item}</li>`).join('');
}
