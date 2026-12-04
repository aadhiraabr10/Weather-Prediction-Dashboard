import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/WeatherMap', () => () => null);

test('renders weather dashboard welcome', () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: /weather dashboard/i })
  ).toBeInTheDocument();
});
