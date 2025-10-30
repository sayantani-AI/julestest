import { render, screen } from '@testing-library/react';
import App from './App';

test('renders network flow monitor title', () => {
  render(<App />);
  const linkElement = screen.getByText(/Network Flow Monitor/i);
  expect(linkElement).toBeInTheDocument();
});
