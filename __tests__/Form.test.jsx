import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Form from '../components/Form';

describe('Form Component', () => {
  it('updates input values and submits correctly', async () => {
    const user = userEvent.setup();
    const mockSubmit = jest.fn();
    
    render(<Form onSubmit={mockSubmit} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const preview = screen.getByTestId('form-preview');

    // Type into inputs
    await user.type(nameInput, 'Alice Test');
    await user.type(emailInput, 'alice@test.com');

    // Assert preview text updates
    expect(preview).toHaveTextContent('Preview: Alice Test - alice@test.com');

    // Submit form
    const submitBtn = screen.getByRole('button', { name: /submit/i });
    await user.click(submitBtn);

    expect(mockSubmit).toHaveBeenCalledTimes(1);
    expect(mockSubmit).toHaveBeenCalledWith({
      name: 'Alice Test',
      email: 'alice@test.com',
    });
  });
});
