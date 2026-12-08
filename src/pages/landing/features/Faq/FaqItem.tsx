import { CaretDownIcon } from '@phosphor-icons/react';

import * as styles from './Faq.css';

type FaqItemProps = { question: string; answer: string };

/**
 * Shows a question as a row that opens in place to show its answer. Its caret points down, and up once it is open.
 */
const FaqItem = ({ question, answer }: FaqItemProps) => (
  <details className={styles.item}>
    <summary className={styles.summary}>
      {question}
      <CaretDownIcon className={styles.caret} aria-hidden="true" />
    </summary>
    <p className={styles.answer}>{answer}</p>
  </details>
);

export default FaqItem;
