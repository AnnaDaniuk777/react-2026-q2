import type { ReactNode } from 'react';
import styles from './RightPanel.module.scss';

interface RightPanelProps {
  children: ReactNode;
}

function RightPanel({ children }: RightPanelProps) {
  return <div className={styles.rightPanel}>{children}</div>;
}

export default RightPanel;
