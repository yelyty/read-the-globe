import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';
import JournalPost, { type Post } from '../components/JournalPost';

const POSTS: Post[] = [
  {
    date: '2026-11-20',
    shown: '20 November 2026',
    title: 'Read The Globe is live',
    text: 'It’s a big milestone! After six months of building, the app is finally ready to welcome its first users.',
  },
];

/**
 * Shows the Journal page, with the teasers of the posts. The posts have no pages of their own yet.
 */
const JournalPage = () => {
  return (
    <PublicLayout
      title="Journal"
      description="Notes on reading the world: what’s new in the atlas, and ideas for where to read next."
      draft
    >
      <h1>Journal</h1>
      <p className={styles.lede}>
        Notes on reading the world: what’s new in the atlas, and ideas for where
        to read next.
      </p>
      <ul className={styles.posts}>
        {POSTS.map((post) => (
          <JournalPost key={post.date} post={post} />
        ))}
      </ul>
    </PublicLayout>
  );
};

export default JournalPage;
