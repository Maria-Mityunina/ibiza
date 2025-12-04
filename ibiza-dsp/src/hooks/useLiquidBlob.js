import { useRef, useCallback } from "react";

export function useLiquidBlob() {
  const spotPathRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const spotPath = spotPathRef.current;
    if (!spotPath) return;

    const svg = e.currentTarget.querySelector(".cta-btn__svg");
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;

    let relX = (e.clientX - rect.left) / rect.width;
    let relY = (e.clientY - rect.top) / rect.height;

    relX = Math.max(0, Math.min(1, relX));
    relY = Math.max(0, Math.min(1, relY));

    const cx = relX * vb.width;
    const cy = relY * vb.height;

    const dx = relX - 0.5;
    const dy = relY - 0.5;
    const len = Math.sqrt(dx * dx + dy * dy) || 0.0001;

    const vx = dx / len;
    const vy = dy / len;
    const dirAngle = Math.atan2(vy, vx);

    const R = 32;
    const SEGMENTS = 70;
    const angleStep = (2 * Math.PI) / SEGMENTS;
    const handleK = (9 / 8) * Math.tan(Math.PI / (2 * SEGMENTS));

    const distanceFactor = Math.min(1.2, len * 6);
    const maxBend = 15;

    let d = "";

    for (let i = 0; i < SEGMENTS; i++) {
      const angle0 = i * angleStep;
      const angle1 = (i + 1) * angleStep;

      const baseBend0 = Math.cos(angle0 - dirAngle);
      const baseBend1 = Math.cos(angle1 - dirAngle);

      const bend0 = maxBend * distanceFactor * baseBend0;
      const bend1 = maxBend * distanceFactor * baseBend1;

      const r0 = R + bend0;
      const r1 = R + bend1;

      const x0 = cx + r0 * Math.cos(angle0);
      const y0 = cy + r0 * Math.sin(angle0);

      const x1 = cx + r1 * Math.cos(angle1);
      const y1 = cy + r1 * Math.sin(angle1);

      const tx0 = -Math.sin(angle0);
      const ty0 = Math.cos(angle0);

      const tx1 = -Math.sin(angle1);
      const ty1 = Math.cos(angle1);

      const h0 = r0 * handleK;
      const h1 = r1 * handleK;

      const c1x = x0 + tx0 * h0;
      const c1y = y0 + ty0 * h0;

      const c2x = x1 - tx1 * h1;
      const c2y = y1 - ty1 * h1;

      if (i === 0) {
        d += `M ${x0} ${y0} `;
      }

      d += `C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x1} ${y1} `;
    }

    d += "Z";

    spotPath.setAttribute("d", d);
  }, []);

  return { spotPathRef, handleMouseMove };
}
