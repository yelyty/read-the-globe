import { m } from '../../../paraglide/messages.js';
import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';
import JournalPost, { type Post } from '../components/JournalPost';

const POSTS: Post[] = [
  {
    date: '2026-11-20',
    title: m.journal_live_title,
    text: m.journal_live_text,
  },
];

/**
 * Shows the Journal page, with the teasers of the posts. The posts have no pages of their own yet.
 */
const JournalPage = () => {
  return (
    <PublicLayout
      title={m.journal_title()}
      description={m.journal_intro()}
      draft
    >
      <h1>{m.journal_title()}</h1>
      <p className={styles.lede}>{m.journal_intro()}</p>
      <ul className={styles.posts}>
        {POSTS.map((post) => (
          <JournalPost key={post.date} post={post} />
        ))}
      </ul>
    </PublicLayout>
  );
};

export default JournalPage;
