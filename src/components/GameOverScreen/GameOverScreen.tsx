import Image from 'next/image';

import type { PrizeStep } from '@/types/game';

import styles from './GameOverScreen.module.css';

type GameOverScreenProps = {
  earnedPrize: PrizeStep | null;
  onRestart: () => void;
};

const GameOverScreen = ({ earnedPrize, onRestart }: GameOverScreenProps) => {
  const prizeText = earnedPrize ? earnedPrize.amount : '$0';

  return (
    <div className={styles.wrapper}>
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
          <div className={styles.scoreSection}>
            <span className={styles.scoreLabel}>Total score:</span>
            <h1 className={styles.scoreAmount}>{prizeText} earned</h1>
          </div>
          <button
            className={styles.restartButton}
            onClick={onRestart}
            type="button"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
};

export { GameOverScreen };
export type { GameOverScreenProps };
