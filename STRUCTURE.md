# 📁 Project Structure

This document explains the organized folder structure for easy collaboration and maintenance.

## 🏗️ Directory Structure

```
src/
├── components/              # React components
│   ├── WallOfLove/         # Main feature component
│   │   ├── WallOfLove.js
│   │   ├── WallOfLove.css
│   │   └── index.js        # Export file
│   ├── ui/                 # Reusable UI components
│   │   ├── ReviewCard/     # Individual review display
│   │   ├── ReviewModal/    # Detailed review popup
│   │   ├── FilterControls/ # Filtering & search controls
│   │   ├── StatsSection/   # Statistics display
│   │   └── index.js        # UI components barrel export
│   └── index.js            # Main components barrel export
├── hooks/                  # Custom React hooks
│   ├── useReviewFilters.js # Review filtering logic
│   ├── usePagination.js    # Pagination functionality
│   └── index.js            # Hooks barrel export
├── utils/                  # Utility functions
│   ├── reviewUtils.js      # Review data processing
│   └── index.js            # Utils barrel export
├── constants/              # Application constants
│   └── index.js            # Filter options, sort options, etc.
├── data/                   # Mock data and data sources
│   └── mockData.js         # Sample review data
├── App.js                  # Main application component
├── App.css                 # Global app styles
├── index.js                # Application entry point
└── index.css               # Global base styles
```

## 🎯 Benefits of This Structure

### **1. Component Organization**
- **`ui/`** folder contains reusable UI components
- **`WallOfLove/`** is the main feature component
- **Index files** provide clean imports

### **2. Custom Hooks**
- **`useReviewFilters`** - Handles filtering and sorting logic
- **`usePagination`** - Manages pagination state
- **Reusable** across different components

### **3. Utility Functions**
- **Pure functions** for data processing
- **Easy to test** and maintain
- **Shared logic** extracted from components

### **4. Constants**
- **Configuration** in one place
- **Easy to modify** filter options, colors, etc.
- **Type safety** and consistency

## 💡 How to Use

### **Import Components**
```javascript
// Clean imports using barrel exports
import { WallOfLove } from './components';
import { ReviewCard, ReviewModal } from './components/ui';
```

### **Import Hooks**
```javascript
import { useReviewFilters, usePagination } from '../hooks';
```

### **Import Utils**
```javascript
import { formatTimestamp, calculateStats } from '../utils';
```

### **Import Constants**
```javascript
import { FILTER_OPTIONS, SORT_OPTIONS } from '../constants';
```

## 🔄 Adding New Components

### **1. UI Component**
```
src/components/ui/NewComponent/
├── NewComponent.js
├── NewComponent.css
└── index.js
```

### **2. Update Barrel Export**
```javascript
// In src/components/ui/index.js
export { default as NewComponent } from './NewComponent';
```

### **3. Feature Component**
```
src/components/NewFeature/
├── NewFeature.js
├── NewFeature.css
└── index.js
```

## 🛠️ Development Guidelines

### **Component Files**
- **One component per folder**
- **Matching CSS file**
- **Index.js for clean exports**

### **Hook Files**
- **Single responsibility**
- **Custom hook prefix (`use`)**
- **Documented parameters and returns**

### **Utility Files**
- **Pure functions only**
- **Well documented**
- **Easy to test**

### **Naming Conventions**
- **PascalCase** for components
- **camelCase** for functions and variables
- **UPPER_SNAKE_CASE** for constants

## 🚀 Benefits for Team Development

1. **Easy Navigation** - Logical folder structure
2. **Clean Imports** - Barrel exports reduce clutter
3. **Reusability** - Shared hooks and utilities
4. **Maintainability** - Separated concerns
5. **Scalability** - Easy to add new features
6. **Testing** - Isolated, testable functions

This structure makes it easy for new developers to understand the codebase and contribute effectively!