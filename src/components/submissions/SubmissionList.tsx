import { useEffect, useState } from 'react';
import { useAppSelector } from '../../store/hooks';
import {
  selectLastAddedId,
  selectSubmissions,
} from '../../store/submissionsSlice';
import SubmissionCard from './SubmissionCard';
import styles from './SubmissionList.module.css';

const HIGHLIGHT_DURATION_MS = 3000;

export default function SubmissionList() {
  const submissions = useAppSelector(selectSubmissions);
  const lastAddedId = useAppSelector(selectLastAddedId);
  const [clearedId, setClearedId] = useState<string | null>(null);

  const highlightedId =
    lastAddedId && lastAddedId !== clearedId ? lastAddedId : null;

  useEffect(() => {
    if (!lastAddedId) return;

    const timer = setTimeout(
      () => setClearedId(lastAddedId),
      HIGHLIGHT_DURATION_MS
    );

    return () => clearTimeout(timer);
  }, [lastAddedId]);

  if (submissions.length === 0) {
    return (
      <p className={styles.empty}>
        No submissions yet. Open a form to add your first one.
      </p>
    );
  }

  return (
    <ul className={styles.grid}>
      {submissions.map((submission) => (
        <li key={submission.id}>
          <SubmissionCard
            submission={submission}
            isNew={submission.id === highlightedId}
          />
        </li>
      ))}
    </ul>
  );
}
