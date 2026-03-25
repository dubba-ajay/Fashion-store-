# LUXE — Fashion E-Commerce Website

A complete, production-ready luxury fashion e-commerce frontend built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools — just open in a browser.

---

## Project Structure

```
fashion-store/
├── index.html              ← Homepage
├── css/
│   └── style.css           ← Full design system & all styles
├── js/
│   └── main.js             ← Cart logic, animations, interactions
└── pages/
    ├── shop.html           ← Collection / Shop page (with filters)
    ├── product.html        ← Product detail page
    ├── checkout.html       ← Checkout (with coupon system)
    ├── account.html        ← My Account (orders, wishlist, profile)
    ├── about.html          ← About / Our Story page
    └── contact.html        ← Contact page
```

---

## Pages Included

| Page       | File                      | Features                                      |
|------------|---------------------------|-----------------------------------------------|
| Homepage   | `index.html`              | Hero, categories, new arrivals, featured strip, testimonials, newsletter |
| Shop       | `pages/shop.html`         | Sidebar filters, product grid, sort, pagination |
| Product    | `pages/product.html`      | Image gallery, size/color selector, add to cart, accordion |
| Checkout   | `pages/checkout.html`     | Form, payment options, coupon codes, order summary |
| Account    | `pages/account.html`      | Orders, wishlist, saved addresses, profile, password |
| About      | `pages/about.html`        | Story, values, team, stats |
| Contact    | `pages/contact.html`      | Contact form, info cards |

---

## Features

- **Cart** — Persistent cart using localStorage, cart drawer with quantity controls
- **Coupon Codes** — Try `LUXE10` (10% off) or `FIRST20` (20% off) on checkout
- **Animations** — Scroll-triggered fade-in animations on all sections
- **Mobile Responsive** — Works on all screen sizes
- **Hover Effects** — Product image swap on hover, link underline animations
- **Marquee Bar** — Auto-scrolling announcement bar
- **Toast Notifications** — "Added to cart" and other feedback

---

## How to Use in VS Code

1. Open the `fashion-store` folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. Site opens at `http://127.0.0.1:5500`

---

## Customisation Guide

### Change brand name
Search and replace `LUXE` / `LUX<span>E</span>` in all HTML files.

### Change colors
Edit CSS variables at the top of `css/style.css`:
```css
:root {
  --black:   #0a0a0a;
  --accent:  #c9a87c;   ← Your brand color here
  --cream:   #f4f1ec;
  ...
}
```

### Change fonts
Replace the Google Fonts import at the top of `css/style.css` and update:
```css
--serif: 'Cormorant Garamond', Georgia, serif;
--sans:  'Jost', sans-serif;
```

### Add real products
In each product card, update the `onclick` on the "Add to Bag" button:
```html
onclick="addToCart({
  id: 'unique-product-id',
  name: 'Product Name',
  brand: 'Brand Name',
  price: 8999,          ← in rupees (integer)
  img: 'path/to/image.jpg',
  size: 'M',
  color: 'Black'
})"
```

### Connect Razorpay
In `pages/checkout.html`, replace the `placeOrder()` function with:
```javascript
function placeOrder() {
  var options = {
    key: "YOUR_RAZORPAY_KEY_ID",
    amount: totalAmount * 100,  // in paise
    currency: "INR",
    name: "LUXE",
    description: "Fashion Purchase",
    handler: function(response) {
      showToast('Payment successful! Order placed.');
      localStorage.removeItem('luxe_cart');
    }
  };
  var rzp = new Razorpay(options);
  rzp.open();
}
```
Also add the Razorpay script in the `<head>`:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

### Connect to WordPress / WooCommerce
Replace static product HTML with PHP template tags:
```php
<!-- In WooCommerce templates, replace static product cards with: -->
<?php while (have_posts()) : the_post(); ?>
  <div class="product-card">
    <!-- woocommerce_template_loop_product_thumbnail() etc. -->
  </div>
<?php endwhile; ?>
```

---

## Moving to WordPress

When you're ready to convert to WooCommerce:
1. Create a WordPress theme folder
2. Copy `css/style.css` → `style.css` (add theme headers)
3. Copy `js/main.js` → `assets/js/main.js`
4. Convert each HTML page to a PHP template file
5. Replace hardcoded products with WooCommerce loop
6. Use WooCommerce hooks for cart/checkout

---

## Coupon Codes (demo)
| Code      | Discount        |
|-----------|-----------------|
| LUXE10    | 10% off         |
| FIRST20   | 20% off         |

---

Built with ♡ — Luxury Minimal Design System
