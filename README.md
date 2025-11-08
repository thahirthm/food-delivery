# 🍔 Eatly - Food Delivery Web App

A modern, fully responsive food delivery web application built with **Next.js 14**, **React**, **Tailwind CSS**, and **Framer Motion**. Features complete authentication, shopping cart, checkout, and smooth animations.

---

## 📁 Project Structure

```
food-delivery/
├── app/
│   ├── layout.js                 # Root layout with AuthProvider & CartProvider
│   ├── page.js                   # Home page
│   ├── login/
│   │   └── page.js              # Login page
│   ├── register/
│   │   └── page.js              # Registration page
│   ├── menu/
│   │   └── page.js              # Menu page with filters & sorting
│   ├── cart/
│   │   └── page.js              # Shopping cart (responsive)
│   ├── checkout/
│   │   └── page.js              # Checkout form (responsive)
│   └── order-confirmation/
│       └── page.js              # Order success page
├── components/
│   ├── Banner.jsx               # Hero banner with animations
│   ├── HomeCategory.jsx         # Category cards with scroll animations
│   ├── Featuredfoods.jsx        # Featured meals with animations
│   ├── Navbar.jsx               # Navigation with search modal
│   ├── Footer.jsx               # Footer section
│   └── Toast.jsx                # Toast notifications
├── context/
│   ├── AuthContext.jsx          # Authentication state management
│   └── CartContext.jsx          # Shopping cart state management
├── public/
│   ├── images/
│   │   ├── foods/              # Local food product images
│   │   ├── banner-asset.png
│   │   ├── cart-empty.png
│   │   ├── login-bg.jpg
│   │   └── register-bg.jpg
│   └── ...
├── styles/
│   ├── globals.css
│   ├── banner.module.css        # Banner styles
│   └── animations.css           # Animation utilities
├── package.json
└── tailwind.config.js
```

---

## ✨ Features Working

### 🔐 **Authentication**
- ✅ User Registration with email, password, and confirmation
- ✅ User Login with session persistence
- ✅ Logout functionality
- ✅ LocalStorage-based session management
- ✅ Protected routes (cart operations require login)
- ✅ User dropdown in navbar with logout option

### 🛒 **Shopping Cart**
- ✅ Add items to cart
- ✅ Remove items from cart
- ✅ Increase/decrease item quantities
- ✅ Cart persists across sessions (localStorage)
- ✅ Cart item counter in navbar
- ✅ Cart totals calculation
- ✅ Empty cart state with "Continue Shopping" button

### 📱 **Menu**
- ✅ 16 food items across 4 categories:
  - Breakfast (4 items)
  - Main Course (4 items)
  - Desserts (4 items)
  - Beverages (4 items)
- ✅ Category filtering dropdown
- ✅ Sort options (Name A-Z, Price Low-High, Price High-Low)
- ✅ URL-based category filtering from home page links
- ✅ Item count display
- ✅ Responsive grid layout
- ✅ Loading states on "Add to Cart" buttons
- ✅ Toast notifications on item addition

### 💳 **Checkout**
- ✅ Delivery details form (name, email, phone, address, city, postal code)
- ✅ Form validation with error messages
- ✅ Order summary with cart items
- ✅ Price calculations (subtotal + $2.99 delivery fee)
- ✅ 2-second order processing delay
- ✅ Cart clears after successful order
- ✅ Redirect to order confirmation page

### 🏠 **Home Page**
- ✅ Banner with rotating food image
- ✅ Marquee scrolling text
- ✅ Featured foods section (4 meals)
- ✅ Home category cards (2x2 grid):
  - Breakfast → /menu?category=breakfast
  - Main Course → /menu?category=main
  - Beverages → /menu?category=beverage
  - Desserts → /menu?category=dessert
- ✅ Click category cards to filter menu

### 🔍 **Search**
- ✅ Search icon in navbar header
- ✅ Modal-based search interface
- ✅ Real-time product search
- ✅ Search results grid display
- ✅ Click product to navigate to menu (pre-filtered)
- ✅ Searchable across all 16 items

### 🎨 **Animations (Framer Motion)**
- ✅ Banner section: fade-in + slide-up on load
- ✅ Title animations with staggered timing
- ✅ Product image scale-up animation
- ✅ HomeCategory cards: scroll-triggered animations
- ✅ Featuredfoods: cascade animations on scroll
- ✅ Smooth transitions throughout

### 📱 **Responsive Design**
- ✅ Mobile-first approach
- ✅ Responsive breakpoints: `sm:`, `md:`, `lg:`
- ✅ Cart page: responsive layout (full-width mobile, sticky summary desktop)
- ✅ Checkout page: form on left, summary on bottom (mobile) / right (desktop)
- ✅ Navbar adapts to screen size
- ✅ All images responsive with proper scaling
- ✅ Touch-friendly buttons and inputs

### 🎯 **Additional Features**
- ✅ Order confirmation page with success message
- ✅ Toast notifications (success, error, info)
- ✅ Sticky navbar with scroll-triggered background color
- ✅ Local food images (8 images, fixed assignment)
- ✅ Gradient styling (orange/red theme)
- ✅ Whole number pricing (no decimals)
- ✅ Delivery fee: $2.99
- ✅ No tax calculations
- ✅ Footer with company info and social links

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18
- **Styling**: Tailwind CSS 3.3.0
- **Animations**: Framer Motion 10.x
- **State Management**: React Context API
- **Fonts**: Google Fonts (Epilogue)
- **Icons**: Heroicons (SVG)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Clone or navigate to project
cd food-delivery

# Install dependencies
npm install

# Install additional packages (if needed)
npm install framer-motion react-intersection-observer

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📋 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

---

## 🎨 Color Scheme

- **Primary Gradient**: `linear-gradient(90deg, #ff7802 0%, #ef451c 50%, #ff7802 100%)`
- **Primary Orange**: `#ff7802`
- **Secondary Red**: `#ef451c`
- **Background**: `#F9F7ED` (cream/beige)
- **Text Dark**: `#34533F` (dark green)

---

## 📝 Food Items Pricing

**Breakfast** ($5-$8)
- Sunny side toast - $5
- Pancake stack - $7
- Fruit smoothie - $6
- Avocado toast - $8

**Main Course** ($10-$14)
- Classic margherita pizza - $14
- Grilled chicken wrap - $10
- Crispy tempura sushi roll - $13
- Beef teriyaki bowl - $12

**Desserts** ($6-$9)
- Chocolate lava cake - $8
- Strawberry cheesecake - $9
- Tiramisu - $7
- Vanilla ice cream sundae - $6

**Beverages** ($4-$10)
- Iced coffee - $4
- Fresh orange juice - $5
- Mango lassi - $5
- Cotton candy cocktail - $10

---

## 📦 Deployment

This project can be deployed on Vercel, Netlify, or any Node.js hosting platform.

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Developer Notes

- All authentication uses localStorage (no backend required)
- Cart persists across browser sessions
- Search functionality works across all 16 menu items
- Images are local files (8 images in `/public/images/foods/`)
- Animations use Framer Motion with Intersection Observer for scroll triggers
- Mobile-first responsive design with Tailwind CSS
- Form validation with real-time error checking
- Sticky navbar with scroll detection
