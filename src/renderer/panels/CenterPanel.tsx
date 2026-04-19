import React from 'react';
import styles from './CenterPanel.module.scss';
import { useStore } from '@store/index';

const CenterPanel: React.FC = () => {
  const { openFiles, activeFile } = useStore();

  return (
    <div className={styles.centerPanel}>
      {openFiles.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyContent}>
            <h1>Welcome to SliceCode</h1>
            <p>Open a folder or create a new project to get started</p>
          </div>
        </div>
      ) : (
        <div className={styles.editorContainer}>
          <div className={styles.tabBar}>
            {openFiles.map((file) => (
              <div
                key={file}
                className={`${styles.tab} ${activeFile === file ? styles.active : ''}`}
              >
                <span className={styles.fileName}>{file.split('/').pop()}</span>
                <button className={styles.closeButton} title="Close">
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className={styles.editor}>
            <p style={{ color: '#707070' }}>Editor UI will be implemented here</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CenterPanel;
