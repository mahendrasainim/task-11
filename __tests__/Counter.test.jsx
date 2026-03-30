import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from '../components/Counter';

describe('Counter Component', () => {
  it('increments and decrements the counter value', async () => {
    const user = userEvent.setup();
    render(<Counter />);

    const countValue = screen.getByTestId('count-value');
    expect(countValue).toHaveTextContent('0');

    const incrementBtn = screen.getByText('Increment');
    const decrementBtn = screen.getByText('Decrement');

    // Click increment
    await user.click(incrementBtn);
    expect(countValue).toHaveTextContent('1');

    // Click increment again
    await user.click(incrementBtn);
    expect(countValue).toHaveTextContent('2');

    // Click decrement
    await user.click(decrementBtn);
    expect(countValue).toHaveTextContent('1');
  });
});
