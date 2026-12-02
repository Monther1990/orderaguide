// admin.tables.overview — Reading the table cards: occupied / free, seats, Count visits.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { GridView, TablesPage } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const focus = s.after(1, 10) && !s.after(2, 6) ? 'T-1' : s.after(2, 10) && !s.after(4, 0) ? 'T-3' : null;
  return (
    <>
      <TablesPage>
        <GridView focus={focus} countFocus={s.after(4, 12)} />
      </TablesPage>
      <Finger
        moves={[
          [0, 30, 'card-T-1', false],
          [1, 12, 'status-T-1', false],
          [2, 12, 'status-T-3', false],
          [3, 12, 'seats-T-3', false],
          [4, 14, 'count-visits-switch', false],
        ]}
      />
    </>
  );
}
