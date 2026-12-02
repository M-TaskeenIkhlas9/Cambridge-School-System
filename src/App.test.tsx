import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => window.localStorage.clear());

test('renders the homepage headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/known by name/i);
});

test('switches the whole page to right-to-left Urdu and back', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'اردو' }));
  expect(document.documentElement).toHaveAttribute('lang', 'ur');
  expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('نام سے پہچانا جائے');
  expect(window.localStorage.getItem('cambridge-lang')).toBe('ur');

  fireEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(document.documentElement).toHaveAttribute('dir', 'ltr');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/known by name/i);
});
