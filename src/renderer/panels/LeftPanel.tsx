import React from 'react';
import styles from './LeftPanel.module.scss';

const LeftPanel: React.FC = () => {
  return (
    <div className={styles.leftPanel}>
      <div className={styles.header}>
        <h2>Explorer</h2>
        <button className={styles.actionButton} title="Create new file">
          +
        </button>
      </div>
      <div className={styles.content}>
        <div className={styles.emptyState}>
          <p>Open a folder to get started</p>
        </div>
      </div>
    </div>
  );
};

export default LeftPanel;
