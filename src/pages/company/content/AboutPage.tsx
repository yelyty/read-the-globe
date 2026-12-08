import { Link } from '@tanstack/react-router';

import { m } from '../../../paraglide/messages.js';
import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';

/**
 * Shows the About page.
 */
const AboutPage = () => (
  <PublicLayout
    title={m.about_title()}
    description={m.about_description()}
    draft
  >
    <h1>{m.about_heading()}</h1>
    <p className={styles.lede}>{m.about_lede()}</p>

    <h2>{m.about_marks_title()}</h2>
    <p>{m.about_marks_text()}</p>

    <h2>{m.about_progress_title()}</h2>
    <p>{m.about_progress_text()}</p>

    <h2>{m.about_maker_title()}</h2>
    <p>{m.about_maker_text()}</p>

    <p className={styles.meta}>
      {m.about_questions()} <Link to="/contact">{m.about_write()}</Link>.
    </p>
  </PublicLayout>
);

export default AboutPage;
