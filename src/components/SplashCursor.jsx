import { useEffect, useRef, useState } from 'react';

export default function SplashCursor({
  rainbow = false,
  size = 1,
  force = 1,
  swirl = 3,
  trail = 1,
  clickSplash = true,
  colorSpeed = 1,
  intensity = 1,
  momentum = 1,
  shading = 1,
  glow = 0,
  quality = 'high',
  intro = true,
  contained = false,
}) {
  const [point, setPoint] = useState({ x: -120, y: -120, visible: false });
  const [ripples, setRipples] = useState([]);
  const rippleId = useRef(0);
  const lastPoint = useRef({ x: -120, y: -120 });

  useEffect(() => {
    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      setPoint({ x: event.clientX, y: event.clientY, visible: true });
      lastPoint.current = { x: event.clientX, y: event.clientY };
    };
    const onLeave = (event) => {
      if (event.relatedTarget === null) setPoint((current) => ({ ...current, visible: false }));
    };
    const onDown = (event) => {
      if (!clickSplash || event.pointerType === 'touch' || event.button !== 0) return;
      const id = ++rippleId.current;
      setRipples((current) => [...current.slice(-2), { id, x: event.clientX, y: event.clientY }]);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerout', onLeave, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerout', onLeave);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [clickSplash]);

  const color = rainbow ? 'rgba(235,249,252,.78)' : 'rgba(173,222,237,.78)';
  const scale = Math.max(0.7, Math.min(1.4, size * (0.88 + force * 0.12)));
  const opacity = Math.max(0.12, Math.min(0.8, 0.42 * intensity * Math.max(0.4, shading)));
  const swirlClass = swirl > 0 ? 'splash-cursor has-swirl' : 'splash-cursor';
  const qualityClass = quality === 'high' ? 'quality-high' : 'quality-standard';

  return (
    <div className={`splash-layer ${contained ? 'is-contained' : ''} ${intro ? 'has-intro' : ''} ${qualityClass}`} aria-hidden="true">
      <div
        className={`${swirlClass} ${point.visible ? 'is-visible' : ''}`}
        style={{
          left: point.x,
          top: point.y,
          '--cursor-scale': scale,
          '--cursor-opacity': opacity,
          '--cursor-color': color,
          '--trail': trail,
          '--momentum': momentum,
          '--color-speed': colorSpeed,
          '--glow': glow,
        }}
      />
      {ripples.map((ripple) => (
        <span
          className="cursor-splash-ring"
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y, '--cursor-scale': scale, '--cursor-color': color }}
          onAnimationEnd={() => setRipples((current) => current.filter((item) => item.id !== ripple.id))}
        />
      ))}
      <span className="cursor-splash-core" style={{ left: point.x, top: point.y, '--cursor-scale': scale, '--cursor-opacity': opacity }} />
    </div>
  );
}
