import React from 'react';
import styles from './TopBar.module.scss';
import { useStore } from '@store/index';

const TopBar: React.FC = () => {
  const { currentProject, mode, setAIMode, apiKey } = useStore();

  return (
    <div className={styles.topBar}>
      <div className={styles.left}>
        <div className={styles.projectInfo}>
          <span className={styles.projectName}>
            {currentProject ? currentProject.split('/').pop() : 'No Project'}
          </span>
        </div>
      </div>

      <div className={styles.center}>
        <div className={styles.modeSelector}>
          <button
            className={`${styles.modeButton} ${mode === 'chat' ? styles.active : ''}`}
            onClick={() => setAIMode('chat')}
            title="Chat mode - Quick questions and lightweight edits"
          >
            Chat
          </button>
          <button
            className={`${styles.modeButton} ${mode === 'plan' ? styles.active : ''}`}
            onClick={() => setAIMode('plan')}
            title="Plan mode - Structured planning"
          >
            Plan
          </button>
          <button
            className={`${styles.modeButton} ${mode === 'agent' ? styles.active : ''}`}
            onClick={() => setAIMode('agent')}
            title="Agent mode - Full autonomous execution"
          >
            Agent
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.status}>
          {apiKey ? (
            <span className={styles.statusBadge} title="API Key configured">
              ✓ Ready
            </span>
          ) : (
            <span className={styles.statusBadge} style={{ color: '#ef4444' }} title="No API Key">
              ⚠ Setup needed
            </span>
          )}
        </div>
        <button
          className={styles.settingsButton}
          title="Settings"
          onClick={() => {
            /* Open settings */
          }}
        >
          ⚙️
        </button>
      </div>
    </div>
  );
};

export default TopBar;
