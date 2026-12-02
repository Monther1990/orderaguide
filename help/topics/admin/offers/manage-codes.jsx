// admin.offers.manage-codes — Removing a code, and reopening an expired one with a new end date.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { CodeSheet, CodesView, OffersPage, RemoveCodeDialog, ReopenCodeDialog, TABLE10, WELCOME5 } from './screens.jsx';

export default function ManageCodes() {
  const s = useStage();
  const ph = s.phone;
  const removed = s.after(2, 26);
  const reopened = s.after(5, 26);
  const t10 = removed ? { ...TABLE10, status: 'removed' } : TABLE10;
  const w5 = reopened ? { ...WELCOME5, status: 'active', window: '2027-01-31' } : WELCOME5;

  const removeDlg = s.after(2, 24) ? 1 - s.prog(2, 24, 10) : s.prog(1, 22, 12);
  const reopenAt = ph ? 42 : 26;
  const reopenDlg = s.after(5, 24) ? 1 - s.prog(5, 24, 10) : s.prog(3, reopenAt, 12);

  // Phone only: the row opens a details sheet; Remove / Reopen live there.
  let sheetRow = null;
  let sheet = 0;
  if (ph) {
    if (s.after(3, 0)) {
      sheetRow = w5;
      sheet = s.after(5, 24) ? 1 - s.prog(5, 24, 10) : s.prog(3, 16, 12);
    } else {
      sheetRow = t10;
      sheet = s.after(2, 24) ? 1 - s.prog(2, 24, 10) : s.prog(0, 42, 14);
    }
  }

  const toastRemoved = s.prog(2, 32, 10) * (1 - s.prog(3, 0, 8));
  const toastReopened = s.prog(5, 32, 10);

  const moves = ph
    ? [
        [0, 40, 'code-row-0'],
        [1, 20, 'sheet-remove'],
        [2, 20, 'dlg-remove'],
        [2, 38, 'code-row-0', false],
        [3, 14, 'code-row-1'],
        [3, 40, 'sheet-reopen'],
        [4, 14, 'dlg-date'],
        [5, 16, 'dlg-reopen'],
        [5, 38, 'code-row-1', false],
      ]
    : [
        [0, 30, 'code-used-0', false],
        [0, 62, 'code-window-0', false],
        [1, 20, 'code-remove-0'],
        [2, 20, 'dlg-remove'],
        [2, 38, 'code-row-0', false],
        [3, 24, 'code-reopen-1'],
        [4, 14, 'dlg-date'],
        [5, 16, 'dlg-reopen'],
        [5, 38, 'code-row-1', false],
      ];

  return (
    <>
      <OffersPage tab="codes">
        <CodesView rows={[t10, w5]} />
      </OffersPage>
      {ph && <CodeSheet open={sheet} row={sheetRow} />}
      <RemoveCodeDialog open={removeDlg} pressed={s.after(2, 20) && !s.after(2, 24)} />
      <ReopenCodeDialog
        open={reopenDlg}
        date={s.typed('2027-01-31', 4, 16, 20)}
        focus={s.after(4, 14) && !s.after(5, 10)}
        pressed={s.after(5, 16) && !s.after(5, 22)}
      />
      <Toast show={toastRemoved}>{s.tx(L.codeRemoved)}</Toast>
      <Toast show={toastReopened}>{s.tx(L.codeReopened)}</Toast>
      <Finger moves={moves} />
    </>
  );
}
