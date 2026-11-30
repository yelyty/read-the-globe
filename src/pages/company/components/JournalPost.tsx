import { formatLongDay } from '../../../utils/formatDate';
import * as styles from '../../../layout/PublicLayout/PublicLayout.css';

export type Post = {
  /** the day of the post, as YYYY-MM-DD */
  date: string;
  title: () => string;
  text: () => string;
};

/**
 * Shows the teaser of a Journal post: its date, title, and first lines, in the reader's language.
 */
const JournalPost = ({ post }: { post: Post }) => (
  <li className={styles.post}>
    <time dateTime={post.date}>{formatLongDay(post.date)}</time>
    <h2>{post.title()}</h2>
    <p>{post.text()}</p>
  </li>
);

export default JournalPost;
