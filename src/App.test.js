import { render, screen } from '@testing-library/react';
import App from './App';
import { fetchItemsWithValidUrls } from './services/dynamoDbService';

jest.mock('./services/dynamoDbService', () => ({
  fetchItemsWithValidUrls: jest.fn()
}));

test('renders the simulation and its links from a fixture', async () => {
  fetchItemsWithValidUrls.mockResolvedValueOnce([
    { message_id: 'fixture-1', title: 'Example article', link: 'https://example.com/article' }
  ]);

  render(<App />);

  expect(screen.getByRole('heading', { name: 'Stream Simulation' })).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: 'Example article' }))
    .toHaveAttribute('href', 'https://example.com/article');
});

test('shows the empty state when the source returns no links', async () => {
  fetchItemsWithValidUrls.mockResolvedValueOnce([]);

  render(<App />);

  expect(await screen.findByText('No valid links found.')).toBeInTheDocument();
});
