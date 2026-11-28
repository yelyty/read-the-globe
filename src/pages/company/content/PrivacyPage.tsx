import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';

/**
 * Shows the Privacy page.
 */
const PrivacyPage = () => (
  <PublicLayout
    title="Privacy"
    description="What Read The Globe stores, why it needs it, and how you can download or delete your data."
    draft
  >
    <h1>Privacy</h1>
    <p className={styles.lede}>
      The short version: Read The Globe only stores what it needs to keep your
      atlas running. Your data is yours, and you can download it or delete it
      whenever you like.
    </p>
    <p className={styles.meta}>Last updated 20 November 2026</p>

    <h2>What we store</h2>
    <ul>
      <li>
        <b>Your account:</b> your display name, email address and a securely
        stored password.
      </li>
      <li>
        <b>Your atlas:</b> the books you log, their authors and places, your
        reading goals and your "Next to read" list.
      </li>
      <li>
        <b>Your preferences:</b> your language and light or dark theme settings.
      </li>
    </ul>

    <h2>What we don't do</h2>
    <p>
      We don't show ads, sell your personal data or track you across other
      websites. Postcards are images you create and save for yourself; your
      atlas doesn't have a public page.
    </p>

    <h2>Cookies</h2>
    <p>
      We use a cookie to keep you signed in. We don't use analytics or
      advertising cookies.
    </p>

    <h2>Your choices</h2>
    <p>
      From your Account page, you can download your reading list as a CSV file
      or your full data backup as a JSON file. You can also clear your atlas or
      delete your account at any time. Deleting your account also deletes your
      atlas.
    </p>
  </PublicLayout>
);

export default PrivacyPage;
