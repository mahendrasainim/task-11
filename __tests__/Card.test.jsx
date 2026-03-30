import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Card from '../components/Card';

describe('Card Component', () => {
  it('renders without crashing', () => {
    render(<Card title="Welcome" content="This is a test card" />);
    expect(screen.getByTestId('card')).toBeInTheDocument();
  });

  it('displays the correct title and content', () => {
    render(<Card title="Hello World" content="Test Content 123" />);
    expect(screen.getByText('Hello World')).toBeInTheDocument();
    expect(screen.getByText('Test Content 123')).toBeInTheDocument();
  });
});
