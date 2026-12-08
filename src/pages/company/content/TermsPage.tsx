import { m } from '../../../paraglide/messages.js';
import { formatLongDay } from '../../../utils/formatDate';
import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';

const UPDATED = '2026-11-20';

/**
 * Shows the Terms of use page.
 */
const TermsPage = () => (
  <PublicLayout title={m.terms_title()} description={m.terms_intro()} draft>
    <h1>{m.terms_title()}</h1>
    <p className={styles.lede}>{m.terms_intro()}</p>
    <p className={styles.meta}>
      {m.company_updated({ date: formatLongDay(UPDATED) })}
    </p>
    <h2>{m.terms_use_title()}</h2>
    <p>{m.terms_use_text()}</p>
    <h2>{m.terms_yours_title()}</h2>
    <p>{m.terms_yours_text()}</p>
    <h2>{m.terms_fair_title()}</h2>
    <p>{m.terms_fair_text()}</p>
    <h2>{m.terms_map_title()}</h2>
    <p>{m.terms_map_text()}</p>
    <h2>{m.terms_changes_title()}</h2>
    <p>{m.terms_changes_text()}</p>
    <h2>{m.terms_contact_title()}</h2>
  </PublicLayout>
);

export default TermsPage;
