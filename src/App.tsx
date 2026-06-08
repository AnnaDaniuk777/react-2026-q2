import { useState } from 'react';
import Modal from './components/Modal/Modal';
import UncontrolledForm from './components/forms/UncontrolledForm';
import HookForm from './components/forms/HookForm';
import SubmissionList from './components/submissions/SubmissionList';
import styles from './App.module.css';

type ActiveForm = 'uncontrolled' | 'react-hook-form' | null;

export default function App() {
  const [activeForm, setActiveForm] = useState<ActiveForm>(null);

  const closeModal = () => setActiveForm(null);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>React Forms</h1>
        <p className={styles.subtitle}>
          Two ways to build the same form: uncontrolled (FormData) and React
          Hook Form. Both validate with one shared Zod schema and store results
          in Redux.
        </p>
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.openButton}
            onClick={() => setActiveForm('uncontrolled')}
          >
            Open Uncontrolled Form
          </button>
          <button
            type="button"
            className={styles.openButton}
            onClick={() => setActiveForm('react-hook-form')}
          >
            Open React Hook Form
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <h2 className={styles.sectionTitle}>Submissions</h2>
        <SubmissionList />
      </main>

      <Modal
        isOpen={activeForm === 'uncontrolled'}
        title="Uncontrolled Form"
        onClose={closeModal}
      >
        <UncontrolledForm onSuccess={closeModal} />
      </Modal>

      <Modal
        isOpen={activeForm === 'react-hook-form'}
        title="React Hook Form"
        onClose={closeModal}
      >
        <HookForm onSuccess={closeModal} />
      </Modal>
    </div>
  );
}
