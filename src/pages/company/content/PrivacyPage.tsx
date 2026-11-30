import { m } from '../../../paraglide/messages.js';
import { formatLongDay } from '../../../utils/formatDate';
import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';

const UPDATED = '2026-11-20';

/**
 * Shows the Privacy page.
 */
const PrivacyPage = () => (
  <PublicLayout
    title={m.privacy_title()}
    description={m.privacy_description()}
    draft
  >
    <h1>{m.privacy_title()}</h1>
    <p className={styles.lede}>{m.privacy_lede()}</p>
    <p className={styles.meta}>
      {m.company_updated({ date: formatLongDay(UPDATED) })}
    </p>

    <h2>{m.privacy_store_title()}</h2>
    <ul>
      <li>
        <b>{m.privacy_account_label()}</b>
        {m.privacy_account_text()}
      </li>
      <li>
        <b>{m.privacy_atlas_label()}</b>
        {m.privacy_atlas_text()}
      </li>
      <li>
        <b>{m.privacy_prefs_label()}</b>
        {m.privacy_prefs_text()}
      </li>
    </ul>

    <h2>{m.privacy_dont_title()}</h2>
    <p>{m.privacy_dont_text()}</p>

    <h2>{m.privacy_cookies_title()}</h2>
    <p>{m.privacy_cookies_text()}</p>

    <h2>{m.privacy_choices_title()}</h2>
    <p>{m.privacy_choices_text()}</p>
  </PublicLayout>
);

export default PrivacyPage;
