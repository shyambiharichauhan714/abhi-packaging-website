import React, { useEffect, useRef } from 'react';
import { Factory } from 'lucide-react';

/**
 * BOPP Bag Manufacturing hero visual — an animated manufacturer showcase:
 * a floating photo card with the real self-seal BOPP bags fan photo, rotating
 * orbit rings, location chips and a pointer parallax tilt.
 * Purely decorative (aria-hidden); all copy is existing ABHI PACKAGING copy.
 */
export default function ManufacturingVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--mnv-s', String(Math.min(1, width / 460)));
    };
    fit();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Pointer parallax tilt on the scene.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      wrap.style.setProperty('--mnv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--mnv-ry', `${ty.toFixed(2)}deg`);
    };
    const move = (event) => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ty = px * 11;
      tx = -py * 7;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    wrap.addEventListener('mousemove', move);
    wrap.addEventListener('mouseleave', leave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      wrap.removeEventListener('mousemove', move);
      wrap.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div className="mnv" ref={stageRef} aria-hidden="true">
      <span className="mnv-glow" />
      <span className="mnv-dots" />
      <div className="mnv-parallax" ref={wrapRef}>
        <div className="mnv-inner">
          <span className="mnv-ring mnv-ring-a"><i className="mnv-orbit-dot" /></span>
          <span className="mnv-ring mnv-ring-b"><i className="mnv-orbit-dot mnv-orbit-dot-b" /></span>

          <div className="mnv-card-wrap">
            <span className="mnv-back" />
            <article className="mnv-card">
              <div className="mnv-photo">
                <img src="/images/bopp-selfseal-fan.jpg" alt="" draggable="false" />
                <div className="mnv-photo-top">
                  <span className="mnv-pill mnv-pill-glass"><i className="mnv-dot" /> BOPP BAG PRODUCTION</span>
                </div>
              </div>
              <div className="mnv-body">
                <span className="mnv-icon"><Factory size={19} strokeWidth={2.2} /></span>
                <span className="mnv-copy">
                  <b>Manufacturing</b>
                  <small>Vasai (East), Palghar, Maharashtra.</small>
                </span>
              </div>
              <span className="mnv-sheen" />
            </article>
          </div>

          <span className="mnv-chip mnv-chip-1">MANUFACTURING</span>
          <span className="mnv-chip mnv-chip-2"><i className="mnv-ping" /> VASAI (EAST)</span>
          <span className="mnv-chip mnv-chip-3">BOPP BAGS</span>

          <span className="mnv-spark mnv-spark-a" />
          <span className="mnv-spark mnv-spark-b" />
        </div>
      </div>
    </div>
  );
}
