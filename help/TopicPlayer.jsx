// Loaded only when a topic is opened: brings in Remotion + the topic's composition.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Player } from '@remotion/player';
import { Html5Audio, Sequence } from 'remotion';
import DeviceFrame from './DeviceFrame.jsx';
import StepControls from './StepControls.jsx';
import { Screen, SIZES } from './ui/stage.jsx';
import { loadDurations, prefs, stepText } from './runtime.js';

const FPS = 30;
const TAIL = 0.6; // seconds of breathing room after each voice clip

function Composition({ Scene, starts, device, screenLang, audio, muted }) {
  return (
    <Screen device={device} lang={screenLang} starts={starts}>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      {!muted &&
        audio?.map((src, i) =>
          src ? (
            <Sequence key={i} from={starts[i]} durationInFrames={starts[i + 1] - starts[i]} layout="none">
              <Html5Audio src={src} />
            </Sequence>
          ) : null,
        )}
    </Screen>
  );
}

function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)';
  const [rm, setRm] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(q);
    if (!mq) return undefined;
    const on = () => setRm(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return rm;
}

export default function TopicPlayer({ topic, helpLang, screenLang, locale, device, audioBase, autoPlay }) {
  const playerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [durations, setDurations] = useState(undefined); // undefined = loading, null = none
  const [muted, setMuted] = useState(() => prefs.muted());
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    let live = true;
    setDurations(undefined);
    loadDurations(helpLang).then((d) => live && setDurations(d?.[topic.id] ?? null));
    return () => { live = false; };
  }, [helpLang, topic.id]);

  // Step lengths: voice length + 0.6 s (never shorter than the step's own animation length).
  const starts = useMemo(() => {
    const out = [0];
    topic.steps.forEach((st, i) => {
      const voice = durations?.[i];
      const len = voice ? Math.max(Math.ceil((voice + TAIL) * FPS), st.frames) : st.frames;
      out.push(out[i] + len);
    });
    return out;
  }, [topic, durations]);
  const total = starts[starts.length - 1];

  const audio = useMemo(() => {
    if (!durations) return null;
    const base = audioBase.replace(/\/?$/, '/');
    return topic.steps.map((_, i) => (durations[i] ? `${base}${helpLang}/${topic.id}/${i + 1}.mp3` : null));
  }, [durations, audioBase, helpLang, topic]);

  const step = useMemo(() => {
    let i = 0;
    while (i < topic.steps.length - 1 && frame >= starts[i + 1]) i++;
    return i;
  }, [frame, starts, topic.steps.length]);

  // Player events → React state.
  useEffect(() => {
    const p = playerRef.current;
    if (!p) return undefined;
    const onFrame = (e) => setFrame(e.detail.frame);
    const onPlay = () => { setPlaying(true); setEnded(false); };
    const onPause = () => setPlaying(false);
    const onEnded = () => { setPlaying(false); setEnded(true); };
    p.addEventListener('frameupdate', onFrame);
    p.addEventListener('seeked', onFrame);
    p.addEventListener('play', onPlay);
    p.addEventListener('pause', onPause);
    p.addEventListener('ended', onEnded);
    return () => {
      p.removeEventListener('frameupdate', onFrame);
      p.removeEventListener('seeked', onFrame);
      p.removeEventListener('play', onPlay);
      p.removeEventListener('pause', onPause);
      p.removeEventListener('ended', onEnded);
    };
  }, [durations]);

  // Start: auto-play (the card tap is the user's first tap), or still frames for reduced motion.
  const ready = durations !== undefined;
  useEffect(() => {
    const p = playerRef.current;
    if (!ready || !p) return;
    if (reducedMotion) {
      p.pause();
      p.seekTo(Math.max(0, starts[1] - 1));
      setFrame(Math.max(0, starts[1] - 1));
    } else if (autoPlay) {
      p.seekTo(0);
      p.play();
    }
  }, [ready, reducedMotion, autoPlay, starts]);

  const goTo = useCallback(
    (i) => {
      const p = playerRef.current;
      if (!p) return;
      const idx = Math.max(0, Math.min(topic.steps.length - 1, i));
      if (reducedMotion) {
        const f = starts[idx + 1] - 1;
        p.pause();
        p.seekTo(f);
        setFrame(f);
      } else {
        p.seekTo(starts[idx]);
        setFrame(starts[idx]);
        setEnded(false);
        p.play();
      }
    },
    [starts, reducedMotion, topic.steps.length],
  );

  const onToggle = () => {
    const p = playerRef.current;
    if (!p) return;
    if (p.isPlaying()) p.pause();
    else if (ended || frame >= total - 1) goTo(0);
    else p.play();
  };
  const onMute = () => {
    const m = !muted;
    setMuted(m);
    prefs.setMuted(m);
  };

  const sentence = stepText(topic, step, helpLang, locale, screenLang);
  const segLen = starts[step + 1] - starts[step];
  const segmentFill = reducedMotion ? 1 : Math.min(1, Math.max(0, (frame - starts[step]) / segLen));
  const size = SIZES[device];
  const Scene = topic.component;

  return (
    <>
      <div className="oh-stage">
        <DeviceFrame device={device}>
          {ready ? (
            <Player
              ref={playerRef}
              component={Composition}
              inputProps={{ Scene, starts, device, screenLang, audio, muted }}
              durationInFrames={total}
              fps={FPS}
              compositionWidth={size.width}
              compositionHeight={size.height}
              style={{ width: '100%', height: '100%' }}
              controls={false}
              loop={false}
              clickToPlay={false}
              doubleClickToFullscreen={false}
              spaceKeyToPlayOrPause={false}
              moveToBeginningWhenEnded={false}
              numberOfSharedAudioTags={2}
              acknowledgeRemotionLicense
            />
          ) : (
            <div className="oh-loading" />
          )}
        </DeviceFrame>
      </div>
      <StepControls
        lang={helpLang}
        step={step}
        total={topic.steps.length}
        sentence={sentence}
        segmentFill={segmentFill}
        playing={playing}
        muted={muted}
        reducedMotion={reducedMotion}
        hasAudio={!!audio}
        onBack={() => goTo(step - 1)}
        onNext={() => goTo(step + 1)}
        onReplay={() => goTo(0)}
        onToggle={onToggle}
        onMute={onMute}
        onSeek={goTo}
      />
    </>
  );
}
