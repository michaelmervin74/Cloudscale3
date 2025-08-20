# CloudScal3 Website

A modern, responsive website built with HTML, CSS, and JavaScript, designed from Figma mockups with exact visual parity and accessibility compliance.

## 🎨 Design Source

- **Figma Design**: [CS3_Web_Mocks](https://www.figma.com/design/2BWsZJ2qRC9hBc2YGwupbp/CS3_Web_Mocks?node-id=98-1500&t=wRI154PlDgWYnlgb-4)
- **Component**: Top Navigation Bar with Dark Background
- **Design Tokens**: Extracted directly from Figma

## 📁 File Structure

```
CloudScal3/
├── index.html              # Main HTML file
├── styles.css              # CSS styles with design tokens
├── script.js               # JavaScript functionality
├── assets/                 # Design assets from Figma
│   ├── 09d66a335eb01bfc9b56cf415ea73eb71a3e4655.png  # Logo
│   └── 8a9de4abcc8b4bff1fb0c51b7fe47a6de1f00cd6.svg  # Dropdown icon
└── README.md               # This file
```

## 🎯 Design Tokens

### Colors
- **Primary Green**: `#97F4BA`
- **Dark Background**: `#151515`
- **White**: `#ffffff`
- **Text Dark**: `#222222`

### Typography
- **Font Family**: Onest (Google Fonts)
- **Navigation Text**: 24px, Medium (500)
- **CTA Button**: 21.5px, SemiBold (600)
- **Letter Spacing**: -0.2986px (CTA button)

### Layout
- **Navigation Height**: 80px
- **Logo Dimensions**: 110px × 39.333px
- **CTA Border Radius**: 33.444px
- **Container Max Width**: 1716px

## ✨ Features

### 🎨 Visual Design
- **Exact Figma Parity**: Pixel-perfect implementation
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: CSS transitions and transforms
- **Modern UI**: Clean, professional appearance

### ♿ Accessibility (A11y)
- **WCAG 2.1 AA Compliance**
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: ARIA labels and roles
- **Focus Management**: Visible focus indicators
- **Skip Links**: Skip to main content
- **High Contrast Support**: Media query for high contrast mode
- **Reduced Motion**: Respects user preferences

### 📱 Responsive Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

### 🔧 Interactive Components
- **Dropdown Menus**: Products and Services
- **Mobile Menu**: Hamburger menu for mobile
- **CTA Button**: Call-to-action with hover effects
- **Smooth Scrolling**: Anchor link navigation

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. For development, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## 🎯 Lighthouse Targets

### Performance
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

### Accessibility
- **Score**: 100/100
- **ARIA Labels**: All interactive elements
- **Color Contrast**: 4.5:1 minimum ratio
- **Focus Indicators**: Visible on all focusable elements

### Best Practices
- **Score**: 100/100
- **HTTPS**: Secure connections
- **No Console Errors**: Clean JavaScript
- **Valid HTML**: Semantic markup

### SEO
- **Score**: 100/100
- **Meta Tags**: Proper title and description
- **Semantic HTML**: Proper heading structure
- **Alt Text**: All images have alt attributes

## 📋 Parity Checklist

### ✅ Visual Elements
- [x] Dark background (#151515)
- [x] Logo placement and sizing
- [x] Navigation menu items
- [x] Dropdown arrows
- [x] CTA button styling
- [x] Typography (Onest font)
- [x] Color scheme
- [x] Spacing and layout

### ✅ Interactive Elements
- [x] Dropdown menu functionality
- [x] Mobile menu toggle
- [x] Hover effects
- [x] Focus states
- [x] Button interactions

### ✅ Responsive Design
- [x] Desktop layout (1200px+)
- [x] Tablet layout (768px-1199px)
- [x] Mobile layout (< 768px)
- [x] Small mobile layout (< 480px)
- [x] Touch-friendly interactions

### ✅ Accessibility
- [x] Semantic HTML structure
- [x] ARIA labels and roles
- [x] Keyboard navigation
- [x] Screen reader support
- [x] Focus management
- [x] Color contrast compliance
- [x] Skip links

### ✅ Performance
- [x] Optimized images
- [x] Efficient CSS
- [x] Minimal JavaScript
- [x] Fast loading times
- [x] Smooth animations

## 🛠️ Customization

### Adding New Pages
1. Create new HTML files
2. Include the same header structure
3. Update navigation links
4. Add page-specific styles

### Modifying Colors
Update CSS custom properties in `styles.css`:
```css
:root {
    --primary-green: #your-color;
    --dark-bg: #your-bg-color;
}
```

### Adding New Components
1. Create component HTML structure
2. Add corresponding CSS classes
3. Include JavaScript functionality if needed
4. Update documentation

## 🐛 Browser Support

- **Chrome**: 90+
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📄 License

This project is created for CloudScal3. All rights reserved.

## 🤝 Contributing

1. Follow the existing code style
2. Test across different browsers
3. Ensure accessibility compliance
4. Update documentation as needed

## 📞 Support

For questions or issues, please contact the development team.
