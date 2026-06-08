import type { Submission } from '../../types/form';
import styles from './SubmissionCard.module.css';

interface SubmissionCardProps {
  submission: Submission;
  isNew: boolean;
}

const SOURCE_LABELS: Record<Submission['source'], string> = {
  uncontrolled: 'Uncontrolled',
  'react-hook-form': 'React Hook Form',
};

export default function SubmissionCard({
  submission,
  isNew,
}: SubmissionCardProps) {
  const cardClassName = isNew
    ? `${styles.card} ${styles.highlight}`
    : styles.card;

  return (
    <article className={cardClassName} data-testid="submission-card">
      <img
        className={styles.image}
        src={submission.picture}
        alt={`${submission.name}'s upload`}
      />
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{submission.name}</h3>
          <span className={styles.badge}>
            {SOURCE_LABELS[submission.source]}
          </span>
        </div>
        <dl className={styles.details}>
          <div className={styles.row}>
            <dt>Age</dt>
            <dd>{submission.age}</dd>
          </div>
          <div className={styles.row}>
            <dt>Email</dt>
            <dd>{submission.email}</dd>
          </div>
          <div className={styles.row}>
            <dt>Gender</dt>
            <dd>{submission.gender}</dd>
          </div>
          <div className={styles.row}>
            <dt>Country</dt>
            <dd>{submission.country}</dd>
          </div>
          <div className={styles.row}>
            <dt>Terms</dt>
            <dd>{submission.acceptTerms ? 'Accepted' : 'Not accepted'}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
