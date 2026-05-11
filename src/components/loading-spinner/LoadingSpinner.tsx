import { Component } from 'react';
import styles from './LoadingSpinner.module.scss';

class LoadingSpinner extends Component {
  render() {
    return (
      <div className={styles.spinnerContainer}>
        <div className={styles.spinner}></div>
        <p className={styles.loadingText}>Loading Pokemon...</p>
      </div>
    );
  }
}

export default LoadingSpinner;
