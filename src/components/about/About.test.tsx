import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import About from './About';

describe('About Component', () => {
  const renderWithRouter = (component: React.ReactNode) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  it('renders about page title', () => {
    renderWithRouter(<About />);
    expect(screen.getByText('About PokeApp')).toBeInTheDocument();
  });

  it('displays author information', () => {
    renderWithRouter(<About />);
    expect(screen.getByText('Author')).toBeInTheDocument();
    expect(screen.getByText(/Anna Daniuk/i)).toBeInTheDocument();
  });

  it('displays course information with link', () => {
    renderWithRouter(<About />);
    expect(screen.getByText('Course')).toBeInTheDocument();
    const courseLink = screen.getByText('RS School React Course');
    expect(courseLink).toBeInTheDocument();
    expect(courseLink.closest('a')).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs'
    );
  });

  it('displays technologies list', () => {
    renderWithRouter(<About />);
    expect(screen.getByText('Technologies')).toBeInTheDocument();
    expect(screen.getByText('React with Hooks')).toBeInTheDocument();
    expect(screen.getByText('React Router')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('SCSS Modules')).toBeInTheDocument();
  });

  it('has back link to home', () => {
    renderWithRouter(<About />);
    const backLink = screen.getByText('Back to Home');
    expect(backLink).toBeInTheDocument();
    expect(backLink.closest('a')).toHaveAttribute('href', '/');
  });
});
