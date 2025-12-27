# Associate Web Developer Test - Landing Page

A responsive landing page built with HTML5, CSS3, SASS, JavaScript ES6, Bootstrap 4, and Swiper.js.

## 📋 Project Overview

This project demonstrates the implementation of a modern, responsive landing page with the following features:
- Responsive design using Bootstrap 4 Grid System
- SASS preprocessing for modular CSS
- ES6 JavaScript for interactive features
- Swiper.js for touch-friendly sliders
- Multi-language support
- Smooth animations and transitions

## 🚀 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **SASS** - CSS preprocessor for better organization
- **JavaScript ES6** - Modern JavaScript features (Classes, Arrow Functions, Template Literals)
- **Bootstrap 4** - Grid layout and responsive utilities
- **Swiper.js** - Touch slider for news and testimonials
- **Node.js** - For SASS compilation (optional)

## 📁 Project Structure

```
eBEYONDS/
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css      # Compiled CSS (auto-generated)
│   ├── scss/
│   │   ├── style.scss     # Main SASS file
│   │   ├── _variables.scss # SASS variables
│   │   ├── _mixins.scss   # SASS mixins
│   │   ├── _header.scss   # Header styles
│   │   ├── _hero.scss     # Hero section styles
│   │   ├── _about.scss    # About section styles
│   │   ├── _news.scss     # News section styles
│   │   ├── _testimonials.scss # Testimonials styles
│   │   ├── _contact.scss  # Contact section styles
│   │   └── _footer.scss   # Footer styles
│   ├── js/
│   │   └── main.js        # ES6 JavaScript
│   └── images/
│       
├── package.json           # Node.js dependencies
└── README.md             # This file
```

## 🛠️ Setup Instructions

### Method 1: Using VS Code Extensions (Recommended for Testing)

1. **Install VS Code Extensions:**
   - [Live Sass Compiler](https://marketplace.visualstudio.com/items?itemName=ritwickdey.live-sass)
   - [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

2. **Setup:**
   - Open the project folder in VS Code
   - Click "Watch Sass" in the status bar to compile SCSS to CSS
   - Right-click on `index.html` and select "Open with Live Server"

### Method 2: Using Node.js (Professional Setup)

1. **Install Node.js:**
   - Download and install from [nodejs.org](https://nodejs.org/)

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run SASS Compiler:**
   ```bash
   npm start
   # or
   npm run sass
   ```

4. **Build for Production:**
   ```bash
   npm run build
   ```

5. **Open in Browser:**
   - Open `index.html` in your browser
   - Or use Live Server extension

## 🎨 Features Implemented

### 1. Responsive Navigation
- Fixed header with transparent background
- Hamburger menu for mobile devices (ES6 class)
- Smooth scroll to sections
- Language switcher dropdown

### 2. Hero Section
- Full-screen hero with gradient background
- Animated illustration
- Responsive typography
- Floating animation effects

### 3. About Section
- Clean, centered content
- Responsive text sizing
- Fade-in animations on scroll

### 4. Latest News Section
- Swiper.js slider implementation
- 3 columns on desktop, responsive on mobile
- Card hover effects
- Custom pagination dots

### 5. Testimonials Section
- Swiper.js with navigation arrows
- Centered testimonial cards
- Quote icon design
- Smooth slide transitions

### 6. Contact Section
- Embedded Google Maps
- Responsive iframe
- Clean section design

### 7. Footer
- Company information
- Social media icons with hover effects
- Copyright information
- Responsive layout

## 🌐 Multi-Language Support

The website supports three languages:
- English (Default)
- Spanish (Español)
- French (Français)

**How to switch languages:**
- Use the language dropdown in the header
- Content updates dynamically using ES6 JavaScript

## 📱 Responsive Breakpoints

- **Mobile:** < 576px
- **Tablet:** 576px - 768px
- **Desktop:** 768px - 992px
- **Large Desktop:** > 992px

## 🎯 ES6 Features Used

1. **Classes:** Object-oriented approach for components
   - `LanguageSwitcher`
   - `HamburgerMenu`
   - `SmoothScroll`
   - `SwiperSliders`
   - `ScrollAnimations`
   - `HeaderScroll`

2. **Arrow Functions:** Concise function syntax

3. **Template Literals:** String interpolation

4. **Const/Let:** Block-scoped variables

5. **Destructuring:** Object and array destructuring

6. **Modules:** ES6 export syntax (ready for bundlers)

## 🎨 SASS Features

1. **Variables:** Colors, fonts, spacing
2. **Mixins:** Reusable style patterns
3. **Nesting:** Organized, hierarchical styles
4. **Partials:** Modular file structure
5. **Functions:** Custom SASS functions
6. **Responsive mixins:** Media query helpers

## 📦 Bootstrap 4 Grid

The layout uses Bootstrap 4's 12-column grid system:
- `.container` for centered content
- `.row` for grid rows
- `.col-*` for responsive columns
- Responsive classes: `col-sm-*`, `col-md-*`, `col-lg-*`, `col-xl-*`

## 🔧 Customization

### Colors
Edit `assets/scss/_variables.scss`:
```scss
$primary-blue: #0066cc;
$dark-blue: #003d7a;
$light-blue: #4d94ff;
```

### Fonts
Edit `assets/scss/_variables.scss`:
```scss
$font-primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

### Sections
Each section has its own SASS partial file in `assets/scss/`:
- Modify individual files for specific sections
- Changes will auto-compile with Live Sass Compiler

## 🖼️ Adding Images

Place your images in the `assets/images/` folder and update references:
- `hero-illustration.png` - Hero section illustration
- `news-1.jpg`, `news-2.jpg`, `news-3.jpg` - News cards

## ✅ Testing Checklist

- [x] HTML5 semantic markup
- [x] CSS3 animations and transitions
- [x] SASS modular architecture
- [x] ES6 JavaScript classes
- [x] Bootstrap 4 grid system
- [x] Responsive design (mobile-first)
- [x] Cross-browser compatibility
- [x] Swiper.js integration
- [x] Language switcher functionality
- [x] Hamburger menu (mobile)
- [x] Smooth scroll navigation
- [x] Loading animations
- [x] Hover effects
- [x] Clean, commented code

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance Optimizations

1. **Lazy Loading:** Images load as needed
2. **Minified CSS:** Use `npm run build` for production
3. **CDN Resources:** Bootstrap and Swiper from CDN
4. **Optimized Animations:** GPU-accelerated transforms

## 📄 License

This project is created for the Associate Web Developer Test.

## 👤 Author

**Your Name**
- Email: sandushiumayanga1916@gmail.com
- GitHub: https://github.com/sandushiUmayanga1916

## 🙏 Acknowledgments

- Bootstrap Team for the grid system
- Swiper.js for the slider library
- Font Awesome for icons
- Google Fonts for typography

---

## 📧 Submission


**Time Spent:** 3 hours
