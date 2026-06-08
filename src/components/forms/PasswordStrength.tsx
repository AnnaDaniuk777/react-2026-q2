import {
  countSatisfied,
  getPasswordChecks,
  getPasswordStrength,
} from '../../utils/passwordStrength';
import styles from './form.module.css';

interface PasswordStrengthProps {
  password: string;
}

const REQUIREMENTS = [
  { key: 'hasNumber', label: 'number' },
  { key: 'hasUppercase', label: 'uppercase letter' },
  { key: 'hasLowercase', label: 'lowercase letter' },
  { key: 'hasSpecial', label: 'special character' },
] as const;

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const checks = getPasswordChecks(password);
  const strength = getPasswordStrength(password);
  const score = countSatisfied(checks);

  return (
    <div className={styles.strength} aria-live="polite">
      <div className={styles.strengthTrack}>
        <div
          className={styles.strengthFill}
          data-strength={strength}
          style={{ width: `${(score / REQUIREMENTS.length) * 100}%` }}
        />
      </div>
      <p className={styles.strengthLabel}>
        Strength: {strength === 'empty' ? '—' : strength}
      </p>
      <ul className={styles.strengthChecks}>
        {REQUIREMENTS.map((requirement) => (
          <li key={requirement.key} data-met={checks[requirement.key]}>
            1 {requirement.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
