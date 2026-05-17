import styles from './LoadingSpinner.module.scss';

function LoadingSpinner() {
  return (
    <div className={styles.spinnerContainer}>
      <div className={styles.spinner}></div>
      <p className={styles.loadingText}>Loading Pokemon...</p>
      </div>
    );
  }

export default LoadingSpinner;
