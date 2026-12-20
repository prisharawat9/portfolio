import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const wrapIndex = (index, length) => (index + length) % length;

export default function CircularCarousel({
  items,
  activeIndex,
  onActiveIndexChange,
  preset = 'cylinder',
  intro = 'rise',
  cardWidth = 220,
  aspectRatio = 1,
  speed = 14,
  captions = false,
  gap = 25,
  tilt = -5,
  curve = 1,
  perspective = 2500,
  autoplay = 'drift',
  interval = 3,
  direction = 'left',
  momentum = 0.6,
  snap = true,
  pauseOnHover = true,
  focusOnClick = true,
  draggable = true,
  parallax = 0.3,
  stretch = 0.5,
  fadeColor = '#071522',
  depthFade = 0.55,
  innerShade = 0.6,
  cornerRadius = 12,
  children,
}) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const dragStart = useRef(null);
  const suppressClick = useRef(false);
  const itemCount = items.length;
  const step = itemCount ? 360 / itemCount : 0;
  const baseRadius = itemCount > 2
    ? (cardWidth + gap) / (2 * Math.tan(Math.PI / itemCount))
    : cardWidth + gap;
  const radius = Math.round(baseRadius * curve * (1 + stretch * 0.08));
  const transitionMs = Math.max(550, Math.min(1200, Math.round(14000 / Math.max(1, speed))));
  const isPaused = userPaused || focused || (pauseOnHover && hovered) || !motionAllowed;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
    const updateMotionPreference = () => setMotionAllowed(!reducedMotion.matches && !coarsePointer.matches);

    updateMotionPreference();
    reducedMotion.addEventListener?.('change', updateMotionPreference);
    coarsePointer.addEventListener?.('change', updateMotionPreference);
    return () => {
      reducedMotion.removeEventListener?.('change', updateMotionPreference);
      coarsePointer.removeEventListener?.('change', updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (autoplay !== 'drift' || isPaused || itemCount < 2 || interval <= 0) return undefined;
    const directionStep = direction === 'left' ? 1 : -1;
    const timer = window.setInterval(() => {
      onActiveIndexChange(wrapIndex(activeIndex + directionStep, itemCount));
    }, interval * 1000);
    return () => window.clearInterval(timer);
  }, [activeIndex, autoplay, direction, interval, isPaused, itemCount, onActiveIndexChange]);

  const move = (amount) => onActiveIndexChange(wrapIndex(activeIndex + amount, itemCount));

  const handlePointerDown = (event) => {
    if (!draggable || (event.pointerType === 'mouse' && event.button !== 0)) return;
    dragStart.current = { x: event.clientX, pointerId: event.pointerId };
    if (event.target?.setPointerCapture) event.target.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    if (!dragStart.current || dragStart.current.pointerId !== event.pointerId) return;
    const delta = event.clientX - dragStart.current.x;
    dragStart.current = null;
    const threshold = 96 - momentum * 48;
    if (Math.abs(delta) > threshold) {
      suppressClick.current = true;
      move(delta < 0 ? 1 : -1);
      window.setTimeout(() => { suppressClick.current = false; }, 0);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  };

  const shellStyle = {
    '--carousel-card-width': `${cardWidth}px`,
    '--carousel-card-height': `${cardWidth / aspectRatio}px`,
    '--carousel-radius': `${radius}px`,
    '--carousel-perspective': `${perspective}px`,
    '--carousel-duration': `${transitionMs}ms`,
    '--carousel-corner-radius': `${cornerRadius}px`,
    '--carousel-fade-color': fadeColor,
    '--carousel-inner-shade': innerShade,
  };

  return (
    <div
      className={`circular-carousel-shell${intro === 'rise' ? ' has-rise-intro' : ''}`}
      data-preset={preset}
      data-captions={captions}
      data-snap={snap}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (!event.target.closest('.carousel-pause')) setFocused(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) || event.relatedTarget?.closest?.('.carousel-pause')) {
          setFocused(false);
        } else {
          setFocused(true);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { dragStart.current = null; }}
      style={shellStyle}
    >
      <div className="experience-carousel-top">
        <span className="experience-track-label">CAREER JOURNAL <i /> {String(itemCount).padStart(2, '0')} ENTRIES</span>
        <div className="experience-controls" role="group" aria-label="Experience carousel controls">
          <button type="button" className="experience-arrow" aria-label="Previous experience" onClick={() => move(-1)}><ChevronLeft size={17} /></button>
          <span className="experience-count" aria-live={isPaused ? 'polite' : 'off'}>{String(activeIndex + 1).padStart(2, '0')} <i /> {String(itemCount).padStart(2, '0')}</span>
          {autoplay === 'drift' && motionAllowed && (
            <button
              type="button"
              className="experience-arrow carousel-pause"
              aria-label={userPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'}
              aria-pressed={userPaused}
              onClick={() => setUserPaused((paused) => !paused)}
            >
              {userPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <button type="button" className="experience-arrow" aria-label="Next experience" onClick={() => move(1)}><ChevronRight size={17} /></button>
        </div>
      </div>

      <div
        className="circular-carousel-stage"
        role="group"
        aria-label="Work experience carousel. Use left and right arrow keys to change entries, or drag the cards."
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div className="circular-carousel-cylinder" style={{ transform: `rotateX(${tilt}deg) rotateY(${-activeIndex * step}deg)` }}>
          {items.map((item, index) => {
            const angle = index * step;
            const offset = Math.min(index === activeIndex ? 0 : Math.abs(index - activeIndex), itemCount - Math.abs(index - activeIndex));
            const sideFade = Math.sin((offset * step * Math.PI) / 360) ** 2;
            const opacity = index === activeIndex ? 1 : Math.max(0.36, 1 - depthFade * sideFade);
            const depth = radius + (index === activeIndex ? parallax * 12 : 0);
            const label = [item.title, item.subtitle, item.metadata].filter(Boolean).join(' — ');

            return (
              <button
                type="button"
                className={index === activeIndex ? 'circular-carousel-card is-active' : 'circular-carousel-card'}
                key={item.title}
                aria-label={`Show ${label}`}
                aria-pressed={index === activeIndex}
                style={{
                  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${depth}px)`,
                  opacity,
                }}
                onClick={(event) => {
                  if (suppressClick.current) {
                    event.preventDefault();
                    return;
                  }
                  if (focusOnClick) onActiveIndexChange(index);
                }}
              >
                <span className="circular-card-index">{String(index + 1).padStart(2, '0')} <i /></span>
                <span className="circular-card-orbit" aria-hidden="true"><i /></span>
                <span className="circular-card-copy">
                  <strong>{item.title}</strong>
                  {item.subtitle && <span>{item.subtitle}</span>}
                  {item.metadata && <small>{item.metadata}</small>}
                </span>
                <span className="circular-card-action">SELECT TO EXPLORE <ChevronRight size={13} /></span>
              </button>
            );
          })}
        </div>
        <span className="circular-carousel-edge circular-carousel-edge-left" aria-hidden="true" />
        <span className="circular-carousel-edge circular-carousel-edge-right" aria-hidden="true" />
      </div>

      <p className="experience-carousel-hint"><span aria-hidden="true">↔</span> Swipe or drag to see more experiences</p>
      {typeof children === 'function' ? children({ isPaused, motionAllowed }) : children}
    </div>
  );
}
