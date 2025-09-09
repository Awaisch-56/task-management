import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders task dashboard', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', { name: /task management dashboard/i });
  expect(headingElement).toBeInTheDocument();
});