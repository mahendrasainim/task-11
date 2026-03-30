import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Button from '../components/Button';

describe('Button Component', () => {
  it('renders without crashing', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('displays the correct text passed via props', () => {
    render(<Button>Submit Form</Button>);
    expect(screen.getByText('Submit Form')).toBeInTheDocument();
  });
});
