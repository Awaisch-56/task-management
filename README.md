# Task Management Dashboard

A **Task Management application** built with **React 18** and **TypeScript**, allowing users to create, edit, delete, search, filter, and sort tasks.  
This project includes full **unit and integration tests** to ensure reliability.

## 📦 Technologies & Libraries Used

- **React 18** - Frontend library for building UI  
- **TypeScript** - Provides type safety and maintainability  
- **CSS Modules** - Scoped component styling  
- **Jest** - Testing framework for unit tests  
- **React Testing Library** - For testing React components and interactions  
- **React Hooks** - Managing state and lifecycle (`useState`, `useEffect`)  
- **Data-testid attributes** - Used for reliable component testing  

## 🧪 Testing Strategy
**Why Not Enzyme?**

This project uses React Testing Library instead of Enzyme because:

1- React 18 Compatibility: Enzyme has limited support for React 18 and requires additional adapters

2- Testing Philosophy: React Testing Library encourages testing user behavior rather than implementation details

3- Future-Proof: React Testing Library is the recommended testing solution by the React team

4- Simplicity: No need for additional adapters or complex setup

**Testing Approach**

*1- Unit Tests*
Component rendering: Verify components render correctly with props

User interactions: Test button clicks, form submissions, and user events

State changes: Verify component state updates correctly

*2- Integration Tests*
Component communication: Test how components work together

Data flow: Verify props are passed correctly between components

User workflows: Test complete user journeys

*3-Custom Hooks Testing*
Test custom hooks in isolation using React Testing Library's hook testing utilities


## Test Structure

src/
  components/
    ComponentName/
      ComponentName.tsx
      ComponentName.module.css
      ComponentName.test.tsx    # Unit tests
      ComponentName.integration.test.tsx # Integration tests
      ComponentName.snapshot.test.tsx    # Snapshot tests
  hooks/
    _tests/
      useCustomHook.test.tsx    # Hook tests


## Test Utilities Used

*render()* - Render components for testing
*screen* - Query elements from the rendered component
*userEvent* - Simulate user interactions
*fireEvent* - Trigger DOM events
*jest.fn()* - Create mock functions
*waitFor* - Handle asynchronous operations


## ⚠️ Known Limitations & Future Improvements

## Current Limitations

*Basic UI:* Minimal styling focused on functionality rather than aesthetics
*No User Authentication:* Single-user application without user accounts
*Limited Mobile Optimization:* Responsive design could be improved

## Future Improvements

*Backend Integration:* Add API connectivity for persistent data storage
*Enhanced UI/UX:* Improve visual design with a modern UI library
*User Authentication:* Add login/signup functionality


## Testing Improvements

*End-to-End Testing:* Add Cypress or Playwright for full workflow testing
*Visual Regression Testing:* Implement visual testing tools
*Accessibility Testing:* Add a11y checks to test suite
*Performance Testing:* Include performance benchmarks in tests