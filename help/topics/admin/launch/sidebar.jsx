// admin.launch.sidebar — Finding “Open app” at the bottom of the admin menu.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { display } from '../../../ui/kit.jsx';
import { NAV } from '../../../ui/strings.js';
import { LaunchBody, ScrolledShell } from './screens.jsx';

export default function Sidebar() {
  const s = useStage();
  const onLaunch = s.after(1, 16);
  const navScroll = s.phone ? s.prog(0, 30, 20) * 60 : s.prog(0, 10, 20) * 120;
  const menuOpen = s.phone ? (s.after(1, 18) ? 1 - s.prog(1, 18, 12) : s.prog(0, 16, 12)) : 0;
  return (
    <>
      <ScrolledShell active={onLaunch ? 'launch' : 'dashboard'} navScroll={navScroll} menuOpen={menuOpen}>
        {onLaunch ? <LaunchBody st={{ focus: s.after(2, 14) && !s.after(3, 10) ? 'pos' : s.after(3, 14) ? 'waiter' : null }} /> : <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(NAV[0].label)}</h1>}
      </ScrolledShell>
      <Finger
        moves={[
          ...(s.phone ? [[0, 14, 'menu-burger']] : []),
          [0, 56, 'nav-launch', false],
          [1, 14, 'nav-launch'],
          [2, 16, 'card-pos', false],
          [3, 16, 'card-waiter', false],
        ]}
      />
    </>
  );
}
