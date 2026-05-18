import styles from './EmptyDetails.module.scss';

function EmptyDetails() {
  return (
    <div className={styles.emptyDetails}>
      <p>Select a Pokemon to view details</p>
    </div>
  );
}

export default EmptyDetails;
