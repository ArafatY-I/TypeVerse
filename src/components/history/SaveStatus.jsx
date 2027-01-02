import { useEffect, useState } from 'react';
import { createRecord } from '../../features/history/createRecord.js';
import { repository } from '../../features/history/sessionRepository.js';

// Shown on a results screen, so it only exists for COMPLETED sessions
export default function SaveStatus(props) {
  const [record] = useState(() => createRecord(props)); // built once
  const [status, setStatus] = useState('Saving...');

  useEffect(() => {
    repository.save(record).then(
      () => setStatus('Saved in this browser.'),
      () => setStatus('Warning: this result could not be saved. Browser storage is unavailable or full.'),
    );
  }, [record]);

  return <p role="status" className="hint">{status}</p>;
}
