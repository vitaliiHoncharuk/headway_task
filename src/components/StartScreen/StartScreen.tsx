import Image from 'next/image';

import styles from './StartScreen.module.css';

type StartScreenProps = {
  gameName: string;
  onStart: () => void;
};

const StartScreen = ({ gameName, onStart }: StartScreenProps) => {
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
          <h1 className={styles.title}>{gameName}</h1>
          <button
            className={styles.startButton}
            onClick={onStart}
            type="button"
          >
            Start
          </button>
        </div>
      </div>
    </div>
  );
};

export { StartScreen };
export type { StartScreenProps };
