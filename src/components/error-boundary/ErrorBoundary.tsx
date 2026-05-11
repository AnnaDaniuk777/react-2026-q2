import { Component, type ReactNode } from 'react';
import styles from './ErrorBoundary.module.scss';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    console.error('Error caught:', error);
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.errorFallback}>
          <div className={styles.errorIcon}>😢</div>
          <h2 className={styles.errorTitle}>Fallback UI</h2>
          <p className={styles.errorMessage}>{this.state.errorMessage}</p>
          <button onClick={this.handleReset} className={styles.resetButton}>
            🔄 Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
