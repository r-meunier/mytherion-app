import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AppHeader from './AppHeader';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { useRouter, usePathname } from 'next/navigation';

// Mock Redux hooks
jest.mock('../store/hooks', () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
}));

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

describe('AppHeader High Fidelity', () => {
  const mockUser = {
    id: 1,
    username: 'Alistair Thorne',
    role: 'ADMIN',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (usePathname as jest.Mock).mockReturnValue('/');
    (useAppSelector as jest.Mock).mockReturnValue({
      isAuthenticated: true,
      user: mockUser,
      isInitialized: true,
    });
  });

  it('hides the top search on the Projects page (pathname === "/")', () => {
    (usePathname as jest.Mock).mockReturnValue('/');
    render(<AppHeader />);
    
    expect(screen.queryByPlaceholderText('Search')).not.toBeInTheDocument();
  });

  it('renders the Search input with correct placeholder inside projects', () => {
    (usePathname as jest.Mock).mockReturnValue('/projects/1');
    render(<AppHeader />);
    
    expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
    expect(screen.getByText('search')).toBeInTheDocument(); // Icon symbol
  });

  it('renders the notifications button', () => {
    render(<AppHeader />);
    
    expect(screen.getByText('notifications')).toBeInTheDocument();
  });

  it('renders no navigation tabs on the home page', () => {
    (usePathname as jest.Mock).mockReturnValue('/');

    render(<AppHeader />);

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByText('Projects')).not.toBeInTheDocument();
  });

  it('does not render the placeholder Grimoire, Chronicles or Atlas links', () => {
    for (const path of ['/', '/projects/1']) {
      (usePathname as jest.Mock).mockReturnValue(path);
      const { unmount } = render(<AppHeader />);
      for (const label of ['Grimoire', 'Chronicles', 'Atlas']) {
        expect(screen.queryByText(label)).not.toBeInTheDocument();
      }
      unmount();
    }
  });

  it('transforms link to "Back to Projects" when in project mode', () => {
    (usePathname as jest.Mock).mockReturnValue('/projects/1');
    
    render(<AppHeader />);
    
    expect(screen.getByText('Back to Projects')).toBeInTheDocument();
    expect(screen.getByText('arrow_back')).toBeInTheDocument(); // Back icon
  });

  it('renders no made-up level or rank labels', () => {
    render(<AppHeader />);

    expect(screen.queryByText(/Level 4/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Archivist|Arbiter|Verified User/)).not.toBeInTheDocument();
  });
});
