'use client';

import { useEffect, useRef } from 'react';

type Props = {
  size?: number;           // lado máximo del cuadro
  gap?: number;            // espacio entre cuadros
  edgeScale?: number;      // tamaño en el borde (1 = tamaño completo)
  innerHole?: number;      // radio interior donde el tamaño base = 0
  cursorRadius?: number;   // influencia del mouse
  cursorStrength?: number; // qué tanto encoge el mouse (0-1)
  color?: string;
};

export default function MeshOverlayFull({
  size            = 8,
  gap             = 18,
  edgeScale       = 1,
  innerHole       = 120,   // px
  cursorRadius    = 260,   // px
  cursorStrength  = 1,     // 1 = desaparece en el centro del cursor
  color           = '#000000',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx    = canvas.getContext('2d')!;
    const dpr    = window.devicePixelRatio || 1;

    /* ——— data de cuadros ——— */
    interface C { x: number; y: number; base: number }
    let squares: C[] = [];

    /** genera malla según tamaño ventana */
    const buildGrid = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;

      canvas.style.width  = `${W}px`;
      canvas.style.height = `${H}px`;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);

      const cols = Math.ceil(W / (size + gap));
      const rows = Math.ceil(H / (size + gap));
      const cx   = W / 2;
      const cy   = H / 2;
      const maxD = Math.hypot(cx, cy);

      squares = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * (size + gap) + size / 2;
          const y = r * (size + gap) + size / 2;
          const dNorm = Math.hypot(x - cx, y - cy) / maxD;  // 0 centro → 1 borde
          let base = edgeScale * dNorm;                     // grande en borde
          if (dNorm < innerHole / maxD) base = 0;           // hueco central
          squares.push({ x, y, base });
        }
      }
    };

    buildGrid();

    /* ——— render ——— */
    let mx = -9999, my = -9999, dirty = true;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const draw = () => {
      if (!dirty) return;
      dirty = false;
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      ctx.fillStyle = color;

      squares.forEach(({ x, y, base }) => {
        let s = base; // tamaño base radial 0-1

        /* factor cursor */
        const dc = Math.hypot(x - mx, y - my);
        if (dc < cursorRadius) {
          const f = 1 - (1 - dc / cursorRadius) * cursorStrength; // 1→edge, (1-strength)→centro
          s *= f;
        }

        if (s <= 0.001) return; // no dibuja

        const sz = size * s;
        ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
      });
    };

    const loop = () => { draw(); requestAnimationFrame(loop); };
    loop();

    /* ——— eventos ——— */
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; dirty = true; };
    const resize = () => { buildGrid(); dirty = true; };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
    };
  }, [size, gap, edgeScale, innerHole, cursorRadius, cursorStrength, color]);

  return (
    <canvas id="meshOverlay"
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 2,
        contain: 'paint',
      }}
    />
  );
}
