import React from 'react';
import styles from '../style/LoadingSpinner.module.css';

const LoadingSpinner: React.FC = () => (
  <div className={styles.overlay}>
    <div className={styles.spinner}></div>
  </div>
);

export default LoadingSpinner;
