# Heywa Assignment - Card Display System

## Project Overview

This is a React TypeScript application that displays different types of cards (Forum posts, Products, and Research articles) in a responsive grid layout. The application features dynamic filtering capabilities, multiple data sets, and accessibility-focused design. Built with Vite, React, TypeScript, and Tailwind CSS.
Filtering follows the following logic: type as exclusive (only 1 at a time), tags are additive and narrows down results.

## Setup Instructions

### Prerequisites

- Node.js (version 22.13.0 or higher)
- npm or yarn

### Installation & Running Locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Your Approach

### Code Structure

- **Component-based architecture**: Separated UI components ([`card.tsx`](src/component/card.tsx), [`fakeResultPageLoading.tsx`](src/component/fakeResultPageLoading.tsx), [`fallbackRender.tsx`](src/component/fallbackRender.tsx))
- **Type safety**: Comprehensive TypeScript types in [`types/card.ts`](src/types/card.ts) and enums in [`enums/card.ts`](src/enums/card.ts)
- **Data management**: Mock data stored in JSON files ([`cards-set-1.json`](src/data/cards-set-1.json), [`cards-set-2.json`](src/data/cards-set-2.json), [`cards-set-3.json`](src/data/cards-set-3.json))
- **Modular design**: Single responsibility principle with reusable components

### Design Decisions & Tradeoffs

- **Union types for cards**: Used discriminated unions to handle different card types (Forum, Product, Research) with type safety
- **Memoization**: Implemented `React.memo` for [`Card`](src/component/card.tsx) component to optimize re-renders
- **Accessibility first**: Added proper ARIA labels, semantic HTML, and keyboard navigation support
- **Error boundaries**: Implemented [`ErrorBoundary`](src/App.tsx) with custom fallback component for graceful error handling
- **Loading states**: Created realistic loading skeletons to improve perceived performance
- **Responsive design**: Mobile-first approach using Tailwind CSS grid system

### What I'd Improve with More Time

- **Routing system**: Add React Router for proper navigation and URL management
- **Suspense integration**: Implement React Suspense for better loading state management
- **Testing suite**: Add comprehensive unit tests and component-level testing with Jest/Vitest and React Testing Library
- **Enhanced error handling**: Create more sophisticated error pages with retry mechanisms
- **Performance optimization**: Implement virtual scrolling for large datasets
- **State management**: Add Context API or Zustand for complex state scenarios
- **API integration**: Replace mock data with real API endpoints
- **Advanced filtering**: Add search functionality, date ranges, and complex filter combinations

## AI Tool Usage

I used GitHub Copilot primarily for accessibility improvements, TypeScript type creation, and generating this README file structure. The AI helped with ARIA labels, semantic HTML structure, and assisted in creating discriminated union types for the card system. However, the core application architecture, component logic, filtering mechanisms, and styling were written and debugged entirely by myself. I also used ChatGPT to determine the right user UX flow for the filtering behaviour.
