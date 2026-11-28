import { Link } from '@tanstack/react-router';

import * as styles from '../../../layout/PublicLayout/PublicLayout.css';
import PublicLayout from '../../../layout/PublicLayout/PublicLayout';

/**
 * Shows the About page.
 */
const AboutPage = () => (
  <PublicLayout
    title="About"
    description="Read The Globe is a reading atlas: every book you log marks where its story is set and where its author comes from."
    draft
  >
    <h1>A map for the books you've read</h1>
    <p className={styles.lede}>
      Read The Globe is a reading atlas. Every book you log marks the map twice:
      where its story is set, and where its author comes from. Over the years,
      it becomes a picture of how far your reading has travelled.
    </p>

    <h2>Why two marks</h2>
    <p>
      A book set in Lagos and a book by an author from Lagos take you to the
      same place in different ways. One shows you the setting; the other offers
      a perspective shaped by it. Keeping both on the map lets you see the
      difference between reading about a place and reading from it.
    </p>

    <h2>Progress you can see on the map</h2>
    <p>
      Your atlas fills in as you read, at whatever pace feels right for you. The
      map is your progress tracker, and it's yours alone. When you want to share
      a little of your journey, you can send a postcard.
    </p>

    <h2>Who's behind the project</h2>
    <p>
      I'm a software developer and a passionate reader. Read The Globe started
      as a little side project, originally built just for myself. I wanted a way
      to see where my reading was taking me and discover perspectives beyond the
      ones I usually encounter. Eventually, I thought it might be fun to share
      it with other readers, too.
    </p>

    <p className={styles.meta}>
      Questions or ideas? <Link to="/contact">Write to me</Link>.
    </p>
  </PublicLayout>
);

export default AboutPage;
