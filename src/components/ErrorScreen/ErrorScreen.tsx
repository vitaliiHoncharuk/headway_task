'use client';

import { useEffect } from 'react';
import Image from 'next/image';

import styles from './ErrorScreen.module.css';

type ErrorScreenProps = {
  errors: string[];
  onRetry?: () => void;
};

const ErrorScreen = ({ errors, onRetry }: ErrorScreenProps) => {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error(
        'Game configuration errors:',
        errors.map((e) => `\n  - ${e}`).join(''),
      );
    }
  }, [errors]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.backgroundShape} />
      <div className={styles.content}>
        <div className={styles.illustrationWrapper}>
          <Image
            src="/images/hand.svg"
            alt=""
            width={624}
            height={367}
            className={styles.illustration}
            priority
            aria-hidden="true"
          />
        </div>
        <div className={styles.textSection}>
          <h1 className={styles.title}>Oops! Something went wrong</h1>
          <p className={styles.subtitle}>Please try again later</p>
          {onRetry && (
            <button
              className={styles.retryButton}
              onClick={onRetry}
              type="button"
            >
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export { ErrorScreen };
export type { ErrorScreenProps };
