import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('./rete', () => ({
  __esModule: true,
  createEditor: jest.fn(),
}));

jest.mock('rete-react-plugin', () => ({
  useRete: () => [{ current: null }, null],
}));

const App = require('./App').default;

test('renders learn rete link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn rete.js/i);
  expect(linkElement).toBeInTheDocument();
});
