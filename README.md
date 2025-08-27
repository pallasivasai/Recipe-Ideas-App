# Recipe Ideas App for Taylor

A modern, responsive web application designed for busy professionals who need quick and easy recipe inspiration based on available ingredients. Built as part of a take-home challenge to demonstrate React development skills and API integration.

## 🌟 Live Demo

**Deployed Application**: [https://recipe-ideas-app-for-ss4q.bolt.host](https://recipe-ideas-app-for-ss4q.bolt.host)

## 📋 Challenge Overview

This project addresses **User Need #3: Recipe Ideas** from the take-home challenge. The application is designed for Taylor, a busy professional who needs help in the kitchen when he comes home from work.

### User Persona
- **Name**: Taylor
- **Occupation**: Busy Professional
- **Needs**: 
  - Cook based on available ingredients
  - Find recipes based on mood/cravings
  - Quick meal solutions for limited time
  - Discover new recipe ideas

## ✨ Features

### Core Functionality
- **Ingredient-Based Search**: Find recipes using ingredients you already have
- **Category Filtering**: Browse recipes by meal type (Beef, Chicken, Vegetarian, etc.)
- **Random Recipe Discovery**: Get inspired with surprise recipe suggestions
- **Detailed Recipe View**: Complete ingredients list, measurements, and cooking instructions
- **Favorites System**: Save favorite recipes with persistent local storage
- **Quick Search Options**: One-click search for common ingredients

### User Experience
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful handling of network errors and empty results
- **Accessibility**: Proper contrast ratios and keyboard navigation

## 🛠 Technology Stack

### Frontend Framework
- **React 18.3.1** with TypeScript for type safety
- **Vite** for fast development and building

### Styling & UI
- **Tailwind CSS** for utility-first styling
- **Lucide React** for consistent iconography
- Custom gradient backgrounds and animations
- Mobile-first responsive design

### State Management
- **React Built-in State** (useState, useEffect)
- **Local Storage** for favorites persistence

### API Integration
- **TheMealDB API** for recipe data
- Custom service layer for API abstraction
- Error handling and data transformation

## 🏗 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── SearchSection.tsx    # Search input and quick options
│   ├── FilterSection.tsx    # Category filtering
│   ├── RecipeGrid.tsx       # Recipe cards display
│   └── RecipeModal.tsx      # Detailed recipe view
├── services/            # API integration layer
│   └── api.ts              # TheMealDB API functions
├── types/               # TypeScript type definitions
│   └── recipe.ts           # Recipe data models
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-ideas-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔌 API Integration

The application uses **TheMealDB API** with the following endpoints:

- **Search by Ingredient**: `filter.php?i={ingredient}`
- **Recipe Details**: `lookup.php?i={id}`
- **Random Recipes**: `random.php`
- **Filter by Category**: `filter.php?c={category}`

### API Service Layer

```typescript
// Example API usage
import { searchByIngredient, getRecipeDetails } from './services/api';

const recipes = await searchByIngredient('chicken');
const details = await getRecipeDetails('52772');
```

## 🎨 Design Decisions

### Visual Design
- **Color Scheme**: Warm food-themed gradients (orange, red, pink)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Layout**: Card-based design with hover effects and micro-interactions
- **Spacing**: Consistent 8px spacing system

### User Experience
- **Progressive Disclosure**: Filters are collapsible to reduce clutter
- **Visual Feedback**: Loading states, hover effects, and smooth transitions
- **Mobile-First**: Responsive design that works on all screen sizes
- **Accessibility**: Proper contrast ratios and semantic HTML

### Performance
- **Optimized Images**: Recipe images loaded from CDN
- **Efficient State Management**: Minimal re-renders with proper state structure
- **Error Boundaries**: Graceful error handling throughout the application

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2-column grid)
- **Desktop**: > 1024px (3-4 column grid)

## 🔧 Key Components

### SearchSection
- Ingredient search input with autocomplete suggestions
- Quick search buttons for common ingredients
- Form validation and submission handling

### RecipeGrid
- Responsive grid layout for recipe cards
- Loading skeleton states
- Favorite toggle functionality
- Hover animations and visual feedback

### RecipeModal
- Detailed recipe view with ingredients and instructions
- YouTube video integration when available
- Responsive modal design
- Accessibility features (keyboard navigation, focus management)

### FilterSection
- Category-based filtering
- Active state management
- Collapsible design for mobile

## 🚀 Deployment

The application is deployed on **Bolt Hosting** and can be accessed at:
[https://recipe-ideas-app-for-ss4q.bolt.host](https://recipe-ideas-app-for-ss4q.bolt.host)

### Build Process
```bash
npm run build
```

The build creates optimized static files in the `dist/` directory.

## 🧪 Testing Approach

### Manual Testing
- Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- Mobile device testing (iOS Safari, Chrome Mobile)
- API error scenarios (network failures, empty results)
- User flow testing (search → view → favorite → repeat)

### Error Handling
- Network request failures
- Empty search results
- Invalid API responses
- Loading state management

## 🔮 Future Enhancements

### Potential Features
- **Meal Planning**: Weekly meal planning with shopping lists
- **Dietary Restrictions**: Filter by allergies and dietary preferences
- **Cooking Time Filter**: Find recipes based on available cooking time
- **Nutrition Information**: Display calorie and macro information
- **Recipe Scaling**: Adjust serving sizes automatically
- **Social Features**: Share recipes and create collections

### Technical Improvements
- **Unit Testing**: Jest and React Testing Library
- **E2E Testing**: Cypress or Playwright
- **Performance Monitoring**: Web Vitals tracking
- **PWA Features**: Offline support and app installation
- **Advanced State Management**: Redux Toolkit for complex state

## 👨‍💻 Development Process

This application was developed using AI assistance to demonstrate modern development practices:

1. **Requirements Analysis**: Interpreted user persona and needs
2. **Architecture Planning**: Designed component structure and data flow
3. **Iterative Development**: Built features incrementally with testing
4. **UI/UX Refinement**: Focused on user experience and visual polish
5. **Performance Optimization**: Ensured fast loading and smooth interactions

## 📄 License

This project is created for educational and demonstration purposes as part of a take-home challenge.

## 🤝 Contributing

This is a demonstration project, but feedback and suggestions are welcome!

---

**Built with ❤️ for Taylor and all busy professionals who love good food**