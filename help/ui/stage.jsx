// Animation engine shared by every composition.
// - <Screen>: the re-created app screen at its true size (1280×800 desktop, 390×844 phone).
// - useStage(): step clock + helpers (after / prog / typed) driven by Remotion's frame.
// - target('id'): mark an element the finger can move to. Positions are MEASURED, so the same
//   composition works on phone and desktop layouts, and finger moves mirror automatically in RTL.
// - <Finger moves={[[step, frame, 'target-id', tap?], …]} />
import { createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

const StageCtx = createContext(null);
export const useStage = () => useContext(StageCtx);

export const SIZES = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

const ease = Easing.bezier(0.25, 0.1, 0.25, 1);

export function Screen({ device = 'desktop', lang = 'en', starts, children }) {
  const frame = useCurrentFrame();
  const rootRef = useRef(null);
  const targets = useRef(new Map());

  const value = useMemo(() => {
    // starts: absolute start frame of every step, plus the total at the end.
    let step = 0;
    while (step < starts.length - 2 && frame >= starts[step + 1]) step++;
    const local = frame - starts[step];
    const abs = (s, f = 0) => (starts[Math.min(s, starts.length - 1)] ?? 0) + f;
    const ar = lang === 'ar';
    return {
      frame, step, local, device, lang, ar, phone: device === 'phone',
      /** pick screen text: tx({en, ar}) */
      tx: (o) => (typeof o === 'string' ? o : ar ? o.ar ?? o.en : o.en),
      /** absolute frame of (step, local frame) */
      at: abs,
      /** true once (step, f) has been reached */
      after: (s, f = 0) => frame >= abs(s, f),
      /** 0→1 eased progress of an animation that starts at (step, f) and lasts `dur` frames */
      prog: (s, f = 0, dur = 12) =>
        interpolate(frame, [abs(s, f), abs(s, f) + dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease }),
      /** text typed in from (step, f) at `cps` characters per second (30 fps) */
      typed: (text, s, f = 0, cps = 14) => {
        const n = Math.floor(((frame - abs(s, f)) / 30) * cps);
        return n <= 0 ? '' : text.slice(0, n);
      },
      target: (id) => (el) => {
        if (el) targets.current.set(id, el);
        else targets.current.delete(id);
      },
      targets,
      rootRef,
    };
  }, [frame, starts, device, lang]);

  const size = SIZES[device];
  return (
    <StageCtx.Provider value={value}>
      <AbsoluteFill
        ref={rootRef}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        lang={lang}
        style={{
          width: size.width,
          height: size.height,
          overflow: 'hidden',
          background: '#f7f4ef',
          color: '#0a0805',
          fontFamily: lang === 'ar' ? "'Readex Pro', Tahoma, sans-serif" : "'Instrument Sans', system-ui, sans-serif",
          fontSize: 15,
        }}
      >
        {children}
      </AbsoluteFill>
    </StageCtx.Provider>
  );
}

/** Centre of a target, in screen pixels (unscaled). */
function measure(stage, id) {
  const el = stage.targets.current.get(id);
  const root = stage.rootRef.current;
  if (!el || !root) return null;
  const r = el.getBoundingClientRect();
  const rr = root.getBoundingClientRect();
  if (!r.width && !r.height) return null;
  const scale = rr.width / root.offsetWidth || 1;
  return { x: (r.left - rr.left + r.width / 2) / scale, y: (r.top - rr.top + r.height / 2) / scale };
}

/**
 * Soft finger / cursor dot.
 * moves: [[step, frame, targetId, tap = true], …] — the dot glides to the target in the
 * 14 frames before (step, frame), then taps (ring + press) if `tap`.
 */
export function Finger({ moves }) {
  const s = useStage();
  const [pos, setPos] = useState({});

  useLayoutEffect(() => {
    const next = {};
    let changed = false;
    for (const [, , id] of moves) {
      if (next[id]) continue;
      const p = measure(s, id);
      next[id] = p;
      const old = pos[id];
      if (!old !== !p || (p && old && (Math.abs(p.x - old.x) > 0.5 || Math.abs(p.y - old.y) > 0.5))) changed = true;
    }
    if (changed) setPos(next);
  });

  if (!moves.length) return null;
  const f = s.frame;
  const list = moves.map(([st, fr, id, tap = true]) => ({ at: s.at(st, fr), id, tap }));
  const first = list[0];
  if (f < first.at - 22) return null;

  // Find the segment we are in.
  let i = 0;
  while (i < list.length - 1 && f >= list[i + 1].at - 14) i++;
  const cur = list[i];
  const prev = list[i - 1];
  const pCur = pos[cur.id];
  if (!pCur) return null;
  let x = pCur.x;
  let y = pCur.y;
  const travel = 14;
  if (prev && pos[prev.id] && f < cur.at) {
    const t = interpolate(f, [cur.at - travel, cur.at], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
    x = pos[prev.id].x + (pCur.x - pos[prev.id].x) * t;
    y = pos[prev.id].y + (pCur.y - pos[prev.id].y) * t;
  }
  // Fade in near the first move.
  const appear = interpolate(f, [first.at - 22, first.at - 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Entering from slightly below on the first move.
  if (!prev && f < cur.at) y += interpolate(f, [cur.at - 22, cur.at], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const since = f - cur.at;
  const pressing = cur.tap && since >= 0 && since < 8;
  const press = pressing ? interpolate(since, [0, 3, 8], [1, 0.82, 1]) : 1;
  const ring = cur.tap && since >= 0 && since < 18 ? since / 18 : null;
  const r = s.phone ? 17 : 13;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 50 }} aria-hidden="true">
      {ring !== null && (
        <div
          style={{
            position: 'absolute', left: x - r * 2.2, top: y - r * 2.2, width: r * 4.4, height: r * 4.4, borderRadius: '50%',
            border: '2px solid rgba(139,26,26,0.5)', opacity: 1 - ring, transform: `scale(${0.45 + ring * 0.55})`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%',
          background: 'rgba(139,26,26,0.28)', border: '2px solid rgba(255,255,255,0.95)',
          boxShadow: '0 2px 10px rgba(10,8,5,0.25)', opacity: appear, transform: `scale(${press})`,
        }}
      />
    </div>
  );
}

/** Slide / fade helper for things that appear (sheets, drawers, toasts). */
export function useAppear(step, frame = 0, dur = 12) {
  const s = useStage();
  return s.prog(step, frame, dur);
}
