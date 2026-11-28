import { PushPinIcon } from '@phosphor-icons/react';

import { m } from '../../../../paraglide/messages.js';
import { btnPrimary } from '../LoginDialog/LoginDialog.css';
import * as styles from './Hero.css';
import HeroBookRow from './HeroBookRow';
import HeroBookStack from './HeroBookStack';
import HeroGlobe from './HeroGlobe';
import { sticker } from './sticker';

/**
 * Shows the first section of the landing: the heading, the button to start, which opens Sign up, and the stickers around them.
 */
const Hero = ({ onSignUp }: { onSignUp: () => void }) => {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-h">
      {/* TODO: recreate stickers in Affinity with stickers border, remove temporary work-around */}
      <svg
        className={`${styles.sticker} ${styles.k1}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '8%',
          '--y': '32%',
          '--s': 'clamp(64px,7.2vw,104px)',
          '--r': '-8deg',
          '--n': '0',
        })}
      >
        <HeroBookRow />
      </svg>
      <svg
        className={`${styles.sticker} ${styles.k2}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '18%',
          '--y': '66%',
          '--s': 'clamp(48px,5.6vw,80px)',
          '--r': '10deg',
          '--n': '1',
        })}
      >
        <g
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="50" cy="16" r="5.5" stroke="var(--gold)" />
          <path d="M50 21.5v5" stroke="var(--gold)" />
          <circle
            cx="50"
            cy="57"
            r="31"
            fill="var(--bg2)"
            stroke="var(--gold)"
          />
          <circle
            cx="50"
            cy="57"
            r="24"
            stroke="var(--line)"
            strokeWidth="1.4"
          />
          <path
            d="M50 30.5v5M50 83.5v-5M23.5 57h5M76.5 57h-5"
            stroke="var(--ink3)"
            strokeWidth="1.6"
          />
          <g>
            <path
              d="M50 38.5 58 57 50 57 42 57 Z"
              fill="var(--rust)"
              stroke="var(--rust)"
            />
            <path
              d="M50 75.5 42 57 50 57 58 57 Z"
              fill="var(--card)"
              stroke="var(--green)"
            />
            <circle cx="50" cy="57" r="2.4" fill="var(--ink)" />
          </g>
        </g>
      </svg>
      <svg
        className={`${styles.sticker} ${styles.k3}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '6%',
          '--y': '80%',
          '--s': 'clamp(56px,6.1vw,88px)',
          '--r': '-14deg',
          '--n': '2',
        })}
      >
        <g
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M50 10c17 0 26 13 26 26 0 18-26 46-26 46S24 54 24 36c0-13 9-26 26-26Z"
            fill="var(--rust)"
            stroke="var(--o-rust)"
          />
          <circle
            cx="50"
            cy="36"
            r="10"
            fill="var(--card)"
            stroke="var(--o-rust)"
          />
          <path
            d="M30 91q20 7 40 0"
            stroke="var(--ink3)"
            strokeWidth="1.8"
            strokeDasharray="3 5"
          />
        </g>
      </svg>
      <svg
        className={`${styles.sticker} ${styles.k4}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '91%',
          '--y': '26%',
          '--s': 'clamp(64px,7.2vw,104px)',
          '--r': '8deg',
          '--n': '3',
        })}
      >
        <HeroGlobe />
      </svg>
      <svg
        className={`${styles.sticker} ${styles.k5}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '82%',
          '--y': '62%',
          '--s': 'clamp(56px,6.1vw,88px)',
          '--r': '-10deg',
          '--n': '4',
        })}
      >
        <g
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect
            x="8"
            y="22"
            width="84"
            height="56"
            rx="4"
            fill="var(--card)"
            stroke="var(--ink3)"
          />
          <path d="M52 30v40" stroke="var(--line)" strokeWidth="1.8" />
          <path
            d="M16 36h26M16 46h20M16 56h24M58 58h26M58 66h20"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <rect
            x="68"
            y="30"
            width="16"
            height="18"
            fill="var(--rust)"
            stroke="var(--o-rust)"
            strokeWidth="2"
          />
        </g>
      </svg>
      <svg
        className={`${styles.sticker} ${styles.k6}`}
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={sticker({
          '--x': '94%',
          '--y': '80%',
          '--s': 'clamp(48px,5.0vw,72px)',
          '--r': '12deg',
          '--n': '5',
        })}
      >
        <HeroBookStack />
      </svg>
      <div className={styles.heroInner}>
        <h1 className={styles.heroTitle} id="hero-h">
          <span className={styles.line1}>{m.landing_hero_line1()}</span>{' '}
          <span className={styles.line2}>{m.landing_hero_line2()}</span>
        </h1>
        <p className={styles.heroSub}>{m.landing_hero_sub()}</p>
        <div className={styles.heroCta}>
          <button type="button" className={`${btnPrimary}`} onClick={onSignUp}>
            <PushPinIcon weight="fill" aria-hidden="true" />
            {m.landing_start()}
          </button>
          <span className={styles.note}>{m.landing_hero_note()}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
