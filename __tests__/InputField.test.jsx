import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import InputField from '../components/InputField';

describe('InputField Component', () => {
  it('renders without crashing', () => {
    render(<InputField placeholder="Enter name" />);
    expect(screen.getByPlaceholderText('Enter name')).toBeInTheDocument();
  });

  it('displays the correct label and placeholder', () => {
    render(<InputField label="Username" placeholder="John Doe" />);
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
  });
});
