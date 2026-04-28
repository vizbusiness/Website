# Visualize - React Landing Page

A modern, responsive landing page for Visualize built with React, Vite, and Material-UI (MUI).

## 🚀 Features

- **Responsive Design**: Mobile-first approach with Material-UI breakpoints
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Component-Based Architecture**: Modular, reusable components
- **Smooth Scrolling**: Anchor-based navigation with smooth scroll behavior
- **Interactive Elements**: Hover effects, form validation, and responsive interactions

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - React component library
- **Styled Components** - CSS-in-JS styling
- **Responsive Design** - Mobile-first approach

## 📱 Sections

1. **Navbar** - Sticky navigation with logo, links, and CTA button
2. **Hero Section** - Full-width banner with title, subtitle, and CTA
3. **About Section** - Two-column layout with image and text
4. **Vision Section** - Mission statement with feature cards
5. **How It Works** - Step-by-step process with green background
6. **Trusted Growth** - Benefits and features in card layout
7. **Milestones** - Statistics and achievement images
8. **FAQ** - Accordion-style questions and answers
9. **Contact** - Contact form with background image
10. **Footer** - Links, social media, and company information

## 🎨 Design System

### Colors
- **Primary**: `#0B3D2E` (Dark Green)
- **Secondary**: `#34D399` (Light Green)
- **Background**: `#F9FAFB` (Light Gray)
- **Text**: `#374151` (Dark Gray)

### Typography
- **Font Family**: Inter, Roboto, Helvetica, Arial
- **Headings**: Bold weights (700-800)
- **Body Text**: Regular weight with optimized line heights

### Components
- **Buttons**: Rounded corners, hover effects, consistent spacing
- **Cards**: Subtle shadows, rounded corners, hover animations
- **Forms**: Clean inputs with focus states and validation

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Livestock-Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Navbar.jsx      # Navigation bar
│   ├── HeroSection.jsx # Hero banner
│   ├── AboutSection.jsx # About section
│   ├── VisionSection.jsx # Vision and features
│   ├── HowItWorksSection.jsx # Process steps
│   ├── TrustedGrowthSection.jsx # Benefits cards
│   ├── MilestonesSection.jsx # Statistics
│   ├── FAQSection.jsx # FAQ accordion
│   ├── ContactSection.jsx # Contact form
│   └── Footer.jsx      # Footer
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🎯 Customization

### Colors
Update the theme in `src/App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#YOUR_COLOR',
      // ... other color variations
    }
  }
});
```

### Content
Each section component can be easily modified:
- Update text content in the component files
- Replace images with your own assets
- Modify the styling using the styled components

### Layout
- Adjust spacing using Material-UI's spacing system
- Modify breakpoints for responsive behavior
- Update grid layouts for different screen sizes

## 📱 Responsive Breakpoints

- **xs**: 0px - 599px (Mobile)
- **sm**: 600px - 899px (Tablet)
- **md**: 900px - 1199px (Desktop)
- **lg**: 1200px+ (Large Desktop)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

**Author**: Visualize Fashion Inc
**Repository**: [https://github.com/vizbusiness/Website.git](https://github.com/vizbusiness/Website.git)

© 2026 Visualize Fashion Inc. All Rights Reserved.

