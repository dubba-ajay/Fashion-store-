/* ============================================
   LUXE — Main JavaScript
   ============================================ */

// ---- Cart State ----
let cart = JSON.parse(localStorage.getItem('luxe_cart') || '[]');

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((a, b) => a + b.qty, 0);
  document.querySelectorAll('.nav__cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id && i.size === product.size && i.color === product.color);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) removeFromCart(index);
  else {
    saveCart();
    renderCart();
  }
}

function renderCart() {
  const body = document.querySelector('.cart-drawer__body');
  const footer = document.querySelector('.cart-drawer__footer');
  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛍</div>
        <h4 style="font-family:var(--serif);font-weight:300;margin-bottom:0.5rem;">Your bag is empty</h4>
        <p>Add something beautiful to begin.</p>
      </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  const total = cart.reduce((a, b) => a + b.price * b.qty, 0);
  const shipping = total > 2999 ? 0 : 199;

  body.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item__img">
        <img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.style.background='var(--sand)'">
      </div>
      <div class="cart-item__info">
        <p class="cart-item__brand">${item.brand || 'Luxe'}</p>
        <p class="cart-item__name">${item.name}</p>
        <p class="cart-item__meta">Size: ${item.size || 'M'} · ${item.color || 'Black'}</p>
        <div class="cart-item__bottom">
          <div class="cart-qty">
            <button class="cart-qty__btn" onclick="updateQty(${i}, -1)">−</button>
            <span class="cart-qty__num">${item.qty}</span>
            <button class="cart-qty__btn" onclick="updateQty(${i}, 1)">+</button>
          </div>
          <span class="cart-item__price">₹${(item.price * item.qty).toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>`).join('');

  if (footer) {
    footer.innerHTML = `
      <div class="cart-subtotal"><span>Subtotal</span><span>₹${total.toLocaleString('en-IN')}</span></div>
      <div class="cart-subtotal"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '₹' + shipping}</span></div>
      <div class="cart-subtotal__total"><span>Total</span><span>₹${(total + shipping).toLocaleString('en-IN')}</span></div>
      <a href="pages/checkout.html" class="btn btn--primary" style="width:100%;justify-content:center;padding:1.1rem;margin-bottom:0.75rem;display:flex;">Proceed to Checkout</a>
      <button class="btn btn--outline" style="width:100%;justify-content:center;" onclick="toggleCart()">Continue Shopping</button>`;
  }
}

// ---- Cart Drawer ----
function toggleCart() {
  const overlay = document.querySelector('.cart-overlay');
  const drawer = document.querySelector('.cart-drawer');
  if (!overlay || !drawer) return;
  overlay.classList.toggle('open');
  drawer.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
}

// ---- Toast ----
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast__icon">✓</span><span class="toast__msg"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast__msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Nav Scroll ----
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Mobile menu
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -4px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
  }

  // Cart icon
  document.querySelectorAll('[data-cart-toggle]').forEach(el => {
    el.addEventListener('click', toggleCart);
  });

  // Close cart on overlay click
  document.querySelector('.cart-overlay')?.addEventListener('click', toggleCart);
}

// ---- Size Selector ----
function initSizeSelector() {
  document.querySelectorAll('.size-btn').forEach(btn => {
    if (btn.classList.contains('unavailable')) return;
    btn.addEventListener('click', () => {
      btn.closest('.size-selector__options').querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

// ---- Color Selector ----
function initColorSelector() {
  document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      swatch.closest('.color-swatches').querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
    });
  });
}

// ---- Accordion ----
function initAccordion() {
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');
      document.querySelectorAll('.accordion-btn').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling?.classList.remove('open');
      });
      if (!isOpen) {
        btn.classList.add('open');
        body?.classList.add('open');
      }
    });
  });
}

// ---- Gallery ----
function initGallery() {
  const thumbs = document.querySelectorAll('.product-gallery__thumb');
  const main = document.querySelector('.product-gallery__main img');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (main) main.src = thumb.querySelector('img')?.src || '';
    });
  });
}

// ---- Product Add to Cart ----
function initProductPage() {
  const addBtn = document.querySelector('.btn--add-to-cart');
  if (!addBtn) return;
  addBtn.addEventListener('click', () => {
    const size = document.querySelector('.size-btn.active')?.textContent || 'M';
    const color = document.querySelector('.color-swatch.active')?.dataset.color || 'Black';
    const product = {
      id: addBtn.dataset.id || 'p1',
      name: addBtn.dataset.name || 'Product',
      brand: addBtn.dataset.brand || '',
      price: parseInt(addBtn.dataset.price) || 0,
      img: addBtn.dataset.img || '',
      size, color
    };
    addToCart(product);
    toggleCart();
  });
}

// ---- Newsletter ----
function initNewsletter() {
  document.querySelector('.newsletter__form')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('.newsletter__input');
    if (input?.value) {
      showToast('Thank you for subscribing!');
      input.value = '';
    }
  });
}

// ---- Animate on Scroll ----
function initAOS() {
  if (!('IntersectionObserver' in window)) return;
  const style = document.createElement('style');
  style.textContent = `
    [data-aos] { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
    [data-aos].aos-in { opacity: 1; transform: translateY(0); }
    [data-aos="fade-left"] { transform: translateX(-28px); }
    [data-aos="fade-left"].aos-in { transform: translateX(0); }
    [data-aos="fade-right"] { transform: translateX(28px); }
    [data-aos="fade-right"].aos-in { transform: translateX(0); }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('aos-in'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  renderCart();
  updateCartCount();
  initSizeSelector();
  initColorSelector();
  initAccordion();
  initGallery();
  initProductPage();
  initNewsletter();
  initAOS();
});
