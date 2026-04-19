import React from 'react';
import styles from './RightPanel.module.scss';
import { useStore } from '@store/index';

const RightPanel: React.FC = () => {
  const { mode, messages } = useStore();

  return (
    <div className={styles.rightPanel}>
      <div className={styles.header}>
        <h2>{mode === 'chat' ? 'Chat' : mode === 'plan' ? 'Plan' : 'Agent'}</h2>
      </div>

      <div className={styles.content}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Start a conversation or delegate a task to the AI</p>
          </div>
        ) : (
          <div className={styles.messageList}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.message} ${styles[msg.role]}`}>
                <p>{msg.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.inputArea}>
        <input
          type="text"
          placeholder={`Ask something or describe a task...`}
          className={styles.input}
        />
        <button className={styles.sendButton} title="Send">
          →
        </button>
      </div>
    </div>
  );
};

export default RightPanel;
