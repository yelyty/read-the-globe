import { useState, type ChangeEvent } from 'react';

import { useShowWorlds } from '../../../../hooks/useReader';
import Checkbox from '../../../../components/Checkbox/Checkbox';
import Hint from '../../../../components/Hint/Hint';
import StatusLine from '../../../../components/StatusLine/StatusLine';
import { m } from '../../../../paraglide/messages.js';
import * as styles from '../../AccountPage.css';
import AccountSection from '../../components/AccountSection';
import { useSaveShowWorlds } from './useSaveShowWorlds';

/**
 * Shows the Your atlas section, where the reader can turn Beyond the map on or off.
 * Beyond the map holds the imagined worlds, so a reader who doesn't read fantasy can leave it out.
 * The setting saves when it changes, and a status line shows the result.
 */
const AtlasSettings = () => {
  const showWorlds = useShowWorlds();
  const saveShowWorlds = useSaveShowWorlds();
  const [status, setStatus] = useState('');

  const handleShowWorldsChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setStatus('');

    const problem = await saveShowWorlds(event.target.checked);

    if (problem) console.error(problem);
    setStatus(problem ? m.account_setting_failed() : m.account_saved());
  };

  return (
    <AccountSection title={m.account_atlas_title()}>
      <label className={styles.toggle}>
        <Checkbox
          checked={showWorlds}
          aria-describedby="ac-worlds-hint"
          onChange={handleShowWorldsChange}
        />
        {m.account_show_worlds()}
      </label>
      <Hint id="ac-worlds-hint">{m.account_show_worlds_hint()}</Hint>
      <StatusLine>{status}</StatusLine>
    </AccountSection>
  );
};

export default AtlasSettings;
