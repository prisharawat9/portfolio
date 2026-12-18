import { useEffect, useRef } from 'react';

function parseHex(value) {
  const clean = value.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((part) => part + part).join('') : clean;
  const number = Number.parseInt(full, 16);
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
}

function mixColor(start, end, amount) {
  const t = Math.max(0, Math.min(1, amount));
  return `rgb(${Math.round(start[0] + (end[0] - start[0]) * t)}, ${Math.round(start[1] + (end[1] - start[1]) * t)}, ${Math.round(start[2] + (end[2] - start[2]) * t)})`;
}

export default function DotField({
  gradientFrom = '#5227FF',
  gradientTo = '#FF9FFC',
  dotRadius = 1.5,
  dotSpacing = 14,
  cursorRadius = 240,
  bulgeStrength = 0.6,
  glowRadius = 160,
  pattern = 'grid',
  glowColor = '#ffffff',
  gradientAngle = 135,
  twist = 0,
  glowIntensity = 0.8,
  baseOpacity = 0.55,
  waveAmplitude = 0,
  speed = 1,
  sparkle = false,
  holdToZoom = false,
  intro = true,
  lightMode = false,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -2000, y: -2000, down: false });
  const configRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true, desynchronized: true });
    if (!canvas || !ctx) return undefined;

    const from = parseHex(gradientFrom);
    const to = parseHex(gradientTo);
    const radians = ((gradientAngle + twist) * Math.PI) / 180;
    const angleX = Math.cos(radians);
    const angleY = Math.sin(radians);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastFrame = 0;
    let startTime = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      configRef.current = { width, height, dpr };
    };

    const onPointerMove = (event) => {
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
    };
    const onPointerDown = (event) => {
      if (event.pointerType === 'touch' || event.button !== 0) return;
      pointerRef.current.down = true;
    };
    const onPointerUp = () => { pointerRef.current.down = false; };

    const draw = (now) => {
      rafId = requestAnimationFrame(draw);
      if (now - lastFrame < (reducedMotion ? 120 : 40)) return;
      lastFrame = now;
      if (!configRef.current) return;
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;
      const rect = canvas.getBoundingClientRect();
      const mx = pointer.x - rect.left;
      const my = pointer.y - rect.top;
      const zoom = holdToZoom && pointer.down ? 1.45 : 1;
      const stride = Math.max(dotSpacing, 3);
      const cols = Math.ceil(width / stride) + 1;
      const rows = Math.ceil(height / stride) + 1;
      const centerX = width / 2;
      const centerY = height / 2;
      const extent = Math.abs(angleX) * centerX + Math.abs(angleY) * centerY || 1;
      const phase = reducedMotion ? 0 : ((now - startTime) / 1000) * speed;
      const glowRgb = parseHex(glowColor);

      for (let row = -1; row < rows; row += 1) {
        for (let col = -1; col < cols; col += 1) {
          let x = col * stride + (row % 2 === 0 && pattern !== 'grid' ? stride * 0.5 : 0);
          let y = row * stride;
          if (waveAmplitude && !reducedMotion) y += Math.sin(x * 0.018 + phase) * waveAmplitude;
          if (zoom !== 1) {
            x = mx + (x - mx) / zoom;
            y = my + (y - my) / zoom;
          }
          const projection = ((x - centerX) * angleX + (y - centerY) * angleY) / extent;
          const colorT = Math.max(0, Math.min(1, projection * 0.5 + 0.5));
          const distance = Math.hypot(x - mx, y - my);
          const near = distance < cursorRadius ? 1 - distance / cursorRadius : 0;
          const glow = distance < glowRadius ? (1 - distance / glowRadius) ** 2 * glowIntensity : 0;
          const opacity = Math.min(0.94, baseOpacity * (lightMode ? 0.42 : 0.66) + near * 0.34 + glow * 0.38);
          const pulse = sparkle && !reducedMotion ? 0.94 + Math.sin(phase * 2 + row * 0.7 + col * 0.46) * 0.06 : 1;
          const radius = Math.max(0.5, dotRadius * (zoom + near * bulgeStrength) * pulse);
          ctx.globalAlpha = opacity;
          ctx.fillStyle = glow > 0.52 ? `rgb(${glowRgb.join(',')})` : mixColor(from, to, colorT);
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (glowIntensity > 0 && Number.isFinite(mx) && mx > -1000) {
        const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, glowRadius);
        gradient.addColorStop(0, lightMode ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.045)');
        gradient.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(mx - glowRadius, my - glowRadius, glowRadius * 2, glowRadius * 2);
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    if (intro && !reducedMotion) startTime = performance.now();
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [gradientFrom, gradientTo, dotRadius, dotSpacing, cursorRadius, bulgeStrength, glowRadius, pattern, glowColor, gradientAngle, twist, glowIntensity, baseOpacity, waveAmplitude, speed, sparkle, holdToZoom, intro, lightMode]);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}
