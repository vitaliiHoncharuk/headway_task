import styles from './MuteButton.module.css';

type MuteButtonProps = {
  isMuted: boolean;
  onToggle: () => void;
};

const SpeakerIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M11 5L6 9H2v6h4l5 4V5z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SpeakerOffIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M11 5L6 9H2v6h4l5 4V5z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="23"
      y1="9"
      x2="17"
      y2="15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line
      x1="17"
      y1="9"
      x2="23"
      y2="15"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MuteButton = ({ isMuted, onToggle }: MuteButtonProps) => {
  return (
    <button
      className={styles.muteButton}
      onClick={onToggle}
      type="button"
      aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
      aria-pressed={isMuted}
    >
      {isMuted ? <SpeakerOffIcon /> : <SpeakerIcon />}
    </button>
  );
};

export { MuteButton };
export type { MuteButtonProps };
