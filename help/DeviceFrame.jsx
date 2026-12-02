import { useEffect, useState } from 'react';

const PHONE_QUERY = '(max-width: 767.98px)';

/** 'phone' when the viewer's viewport is under 768 px, otherwise 'desktop'. */
export function useViewerDevice() {
  const get = () => (typeof window !== 'undefined' && window.matchMedia?.(PHONE_QUERY).matches ? 'phone' : 'desktop');
  const [device, setDevice] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia?.(PHONE_QUERY);
    if (!mq) return undefined;
    const on = () => setDevice(mq.matches ? 'phone' : 'desktop');
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return device;
}

/** iPhone frame or desktop monitor frame (thin bezel + stand) around the re-created screen. */
export default function DeviceFrame({ device, children }) {
  if (device === 'phone') {
    return (
      <div className="oh-phone" dir="ltr">
        <div className="oh-phone-screen">
          <div className="oh-phone-island" aria-hidden="true" />
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="oh-desktop" dir="ltr">
      <div className="oh-desktop-bezel">
        <div className="oh-desktop-screen">{children}</div>
      </div>
      <div className="oh-desktop-chin" aria-hidden="true" />
      <div className="oh-desktop-neck" aria-hidden="true" />
      <div className="oh-desktop-base" aria-hidden="true" />
    </div>
  );
}
