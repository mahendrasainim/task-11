import '@testing-library/jest-dom';
import { render, screen, waitFor } from '@testing-library/react';
import UserProfile from '../components/UserProfile';

// Mock the global fetch function
global.fetch = jest.fn();

describe('UserProfile Component', () => {
  beforeEach(() => {
    // Clear mock calls between tests
    jest.clearAllMocks();
  });

  it('displays a loading state initially', () => {
    // We do not resolve the fetch promise right away to see the loading text
    fetch.mockImplementationOnce(() => new Promise(() => {}));
    
    render(<UserProfile userId={1} />);
    expect(screen.getByTestId('loading-state')).toBeInTheDocument();
  });

  it('renders user details when API call succeeds', async () => {
    const mockUserData = {
      name: 'Leanne Graham',
      email: 'Sincere@april.biz',
      company: { name: 'Romaguera-Crona' }
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockUserData,
    });

    render(<UserProfile userId={1} />);

    // Wait until loading disappears and data is rendered
    await waitFor(() => {
      expect(screen.getByTestId('user-profile')).toBeInTheDocument();
    });

    expect(screen.getByText('Leanne Graham')).toBeInTheDocument();
    expect(screen.getByText('Sincere@april.biz')).toBeInTheDocument();
    expect(screen.getByText('Company: Romaguera-Crona')).toBeInTheDocument();

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
  });

  it('displays an error message when API call fails', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
    });

    render(<UserProfile userId={999} />);

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toBeInTheDocument();
    });

    expect(screen.getByText('Failed to fetch user')).toBeInTheDocument();
  });
});
