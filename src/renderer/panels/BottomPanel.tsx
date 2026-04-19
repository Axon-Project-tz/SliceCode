import React, { useState } from 'react';
import styles from './BottomPanel.module.scss';

type TabType = 'terminal' | 'output' | 'debug';

const BottomPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('terminal');
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (isCollapsed) {
    return (
      <div className={styles.collapsedBar}>
        <button
          className={styles.expandButton}
          onClick={() => setIsCollapsed(false)}
          title="Expand panel"
        >
          ▲
        </button>
      </div>
    );
  }

  return (
    <div className={styles.bottomPanel}>
      <div className={styles.header}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'terminal' ? styles.active : ''}`}
            onClick={() => setActiveTab('terminal')}
          >
            Terminal
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'output' ? styles.active : ''}`}
            onClick={() => setActiveTab('output')}
          >
            Output
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'debug' ? styles.active : ''}`}
            onClick={() => setActiveTab('debug')}
          >
            Debug
          </button>
        </div>
        <button
          className={styles.collapseButton}
          onClick={() => setIsCollapsed(true)}
          title="Collapse panel"
        >
          ▼
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'terminal' && (
          <div className={styles.terminalContent}>
            <p style={{ color: '#707070' }}>Terminal will be integrated here</p>
          </div>
        )}
        {activeTab === 'output' && (
          <div className={styles.outputContent}>
            <p style={{ color: '#707070' }}>Output will be shown here</p>
          </div>
        )}
        {activeTab === 'debug' && (
          <div className={styles.debugContent}>
            <p style={{ color: '#707070' }}>Debug information will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BottomPanel;
