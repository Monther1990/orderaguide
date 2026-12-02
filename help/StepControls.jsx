import { Icon } from './icons.jsx';
import { t } from './i18n.js';

/** Turn “quoted button names” into bold spans so the eye finds them on screen. */
function Sentence({ text }) {
  const parts = String(text).split(/(“[^”]+”|«[^»]+»|"[^"]+")/g);
  return parts.map((p, i) => (/^(“|«|")/.test(p) ? <b key={i}>{p}</b> : p));
}

/**
 * "3 of 7", the step sentence (aria-live), a segmented progress bar and
 * Back · Replay · Pause/Play · Next · Mute.
 */
export default function StepControls({
  lang, step, total, sentence, segmentFill, playing, muted, reducedMotion, hasAudio,
  onBack, onNext, onReplay, onToggle, onMute, onSeek,
}) {
  return (
    <div className="oh-controls">
      <div className="oh-count">{t(lang, 'stepOf', { n: step + 1, total })}</div>
      <p className="oh-sentence" aria-live="polite" aria-atomic="true">
        <Sentence text={sentence} />
      </p>
      <div className="oh-bar">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            className="oh-seg"
            aria-label={t(lang, 'goToStep', { n: i + 1 })}
            aria-current={i === step ? 'step' : undefined}
            onClick={() => onSeek(i)}
          >
            <span>
              <i style={{ width: `${(i < step ? 1 : i === step ? segmentFill : 0) * 100}%` }} />
            </span>
          </button>
        ))}
      </div>
      <div className="oh-buttons">
        <button type="button" className="oh-btn" onClick={onBack} disabled={step === 0}>
          <Icon name="back" size={16} className="oh-flip" />
          <span className="oh-lbl">{t(lang, 'back')}</span>
        </button>
        <button type="button" className="oh-btn" onClick={onReplay}>
          <Icon name="replay" size={16} />
          <span className="oh-lbl">{t(lang, 'replay')}</span>
        </button>
        {!reducedMotion && (
          <button type="button" className="oh-btn" onClick={onToggle}>
            <Icon name={playing ? 'pause' : 'play'} size={16} />
            <span className="oh-lbl">{playing ? t(lang, 'pause') : t(lang, 'play')}</span>
          </button>
        )}
        <button type="button" className="oh-btn oh-primary" onClick={onNext} disabled={step >= total - 1}>
          <span className="oh-lbl">{t(lang, 'next')}</span>
          <Icon name="next" size={16} className="oh-flip" />
        </button>
        {hasAudio && !reducedMotion && (
          <button type="button" className="oh-btn" onClick={onMute} aria-pressed={muted} title={muted ? t(lang, 'unmute') : t(lang, 'mute')}>
            <Icon name={muted ? 'muted' : 'sound'} size={18} />
            <span className="oh-sr">{muted ? t(lang, 'unmute') : t(lang, 'mute')}</span>
          </button>
        )}
      </div>
      {reducedMotion && <p className="oh-note">{t(lang, 'reducedMotion')}</p>}
    </div>
  );
}
