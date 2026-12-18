import { useEffect, useRef, useState } from 'react';

function rgbaFromHex(value, alpha) {
  const clean = value.replace('#', '');
  const expanded = clean.length === 3 ? clean.split('').map((part) => part + part).join('') : clean;
  if (!/^[\da-f]{6}$/i.test(expanded)) return `rgba(0,0,0,${alpha})`;
  const number = Number.parseInt(expanded, 16);
  return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${alpha})`;
}

export default function FlipCard({
  front,
  back,
  axis = 'y',
  flipOnClick = true,
  draggable = true,
  dragDistance = 0,
  tilt = true,
  tiltMax = 12,
  glare = true,
  glareOpacity = 0.22,
  hoverScale = 1.03,
  perspective = 1100,
  stiffness = 170,
  damping = 20,
  width = 300,
  height = 400,
  radius = 22,
  background = '#1c1c1e',
  color = '#f5f5f5',
  shadow = true,
  shadowColor = '#000000',
  shadowOpacity = 0.45,
  onFlipChange,
}) {
  const [flipped, setFlipped] = useState(false);
  const [tiltValue, setTiltValue] = useState({ x: 0, y: 0 });
  const [dragValue, setDragValue] = useState({ x: 0, y: 0 });
  const pointerStart = useRef(null);
  const didDrag = useRef(false);
  const previousFlipped = useRef(false);
  const flipAxis = axis === 'x' ? 'X' : 'Y';
  const stiffnessSeconds = Math.max(0.35, 1.2 - stiffness / 300);
  const dampingCurve = Math.max(0.42, Math.min(0.68, 0.78 - damping / 100));
  const transition = `${stiffnessSeconds}s cubic-bezier(.22,${dampingCurve.toFixed(2)},0,1)`;
  const shadowAlpha = shadow ? Math.max(0, Math.min(1, shadowOpacity)) : 0;
  const boxShadow = shadow
    ? `0 30px 68px ${rgbaFromHex(shadowColor, shadowAlpha)}, 0 8px 18px rgba(91,68,140,.18)`
    : 'none';

  useEffect(() => {
    if (previousFlipped.current !== flipped) {
      previousFlipped.current = flipped;
      onFlipChange?.(flipped);
    }
  }, [flipped, onFlipChange]);

  const toggle = () => {
    if (!flipOnClick || didDrag.current) {
      didDrag.current = false;
      return;
    }
    setFlipped((current) => !current);
  };

  const onPointerDown = (event) => {
    if (!draggable || (event.pointerType === 'mouse' && event.button !== 0)) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    didDrag.current = false;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (tilt && event.pointerType !== 'touch') {
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      setTiltValue({
        x: Math.max(-tiltMax, Math.min(tiltMax, -ny * tiltMax * 1.8)),
        y: Math.max(-tiltMax, Math.min(tiltMax, nx * tiltMax * 1.8)),
      });
      event.currentTarget.style.setProperty('--glare-x', `${Math.round((nx + 0.5) * 100)}%`);
      event.currentTarget.style.setProperty('--glare-y', `${Math.round((ny + 0.5) * 100)}%`);
    }
    if (!pointerStart.current || !draggable) return;
    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    if (Math.hypot(dx, dy) > Math.max(4, dragDistance)) {
      didDrag.current = true;
      setDragValue({ x: Math.max(-28, Math.min(28, dx * 0.18)), y: Math.max(-28, Math.min(28, dy * 0.18)) });
    }
  };

  const onPointerUp = (event) => {
    if (pointerStart.current && didDrag.current) {
      const deltaX = event.clientX - pointerStart.current.x;
      if (Math.abs(deltaX) > 32) setFlipped(deltaX < 0);
    }
    pointerStart.current = null;
    setDragValue({ x: 0, y: 0 });
    setTiltValue({ x: 0, y: 0 });
    if (didDrag.current) window.setTimeout(() => { didDrag.current = false; }, 80);
  };

  const onKeyDown = (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && flipOnClick) {
      event.preventDefault();
      toggle();
    }
  };

  const flipAngle = flipped ? 180 : 0;
  const flipTransform = `rotate${flipAxis}(${flipAngle}deg)`;
  const tiltTransform = axis === 'x'
    ? `rotateY(${tiltValue.y}deg) rotateX(${tiltValue.x}deg)`
    : `rotateX(${tiltValue.x}deg) rotateY(${tiltValue.y}deg)`;
  const hovering = tiltValue.x !== 0 || tiltValue.y !== 0;
  const scale = hoverScale && hovering ? hoverScale : 1;
  const transform = `translate3d(${dragValue.x}px, ${dragValue.y}px, 0) ${flipTransform} ${tiltTransform} scale(${scale})`;

  return (
    <div
      className={`flip-card-shell ${flipped ? 'is-flipped' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={flipped ? 'Student ID card back. Activate to see the portrait side.' : 'Student ID card front. Activate to see more about Prisha.'}
      aria-pressed={flipped}
      onClick={toggle}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={() => { if (!pointerStart.current) setTiltValue({ x: 0, y: 0 }); }}
      onDragStart={(event) => event.preventDefault()}
      style={{
        width,
        height,
        perspective,
        '--card-radius': `${radius}px`,
        '--card-background': background,
        '--card-color': color,
        '--card-shadow-color': shadowColor,
        '--card-glare': glare ? glareOpacity : 0,
        '--card-transition': transition,
        '--spring-damping': damping,
        '--card-transform': transform,
        boxShadow,
      }}
    >
      <div className={`flip-card-inner ${flipped ? 'flipped' : ''}`}>
        <div className="flip-card-face flip-card-front">{front}{glare && <span className="flip-glare" />}</div>
        <div className="flip-card-face flip-card-back" style={{ transform: `rotate${flipAxis}(180deg)` }}>{back}{glare && <span className="flip-glare" />}</div>
      </div>
    </div>
  );
}
