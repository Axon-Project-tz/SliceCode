import React, { useEffect, useState } from 'react';
import styles from './App.module.scss';
import TopBar from './panels/TopBar';
import LeftPanel from './panels/LeftPanel';
import CenterPanel from './panels/CenterPanel';
import RightPanel from './panels/RightPanel';
import BottomPanel from './panels/BottomPanel';
import { useStore } from '@store/index';

const App: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const initializeStore = useStore((state) => state.initialize);

  useEffect(() => {
    initializeStore();
    setIsInitialized(true);
  }, [initializeStore]);

  if (!isInitialized) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinnerContainer}>
          <div className={styles.spinner}></div>
          <p>Initializing SliceCode...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <TopBar />
      <div className={styles.mainLayout}>
        <LeftPanel />
        <CenterPanel />
        <RightPanel />
      </div>
      <BottomPanel />
    </div>
  );
};

export default App;
