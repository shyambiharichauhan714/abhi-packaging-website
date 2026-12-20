import React, { useEffect, useRef } from 'react';
import { Store, Archive, Briefcase } from 'lucide-react';

/**
 * Packaging Applications hero visual — a floating BOPP bag photo panel with
 * three use-case cards (Retail, Storage, Business) drifting over it, rotating
 * orbit rings, category chips and a pointer parallax tilt.
 * Purely decorative (aria-hidden); every label is existing ABHI PACKAGING copy.
 */
export default function ApplicationsVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--apv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--apv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--apv-ry', `${ty.toFixed(2)}deg`);
    };
    const move = (event) => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ty = px * 12;
      tx = -py * 8;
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
    <div className="apv" ref={stageRef} aria-hidden="true">
      <span className="apv-glow" />
      <span className="apv-dots" />
      <div className="apv-parallax" ref={wrapRef}>
        <div className="apv-inner">
          <span className="apv-ring apv-ring-a"><i className="apv-orbit-dot" /></span>
          <span className="apv-ring apv-ring-b"><i className="apv-orbit-dot apv-orbit-dot-b" /></span>

          <figure className="apv-photo">
            <img src="/images/bopp-selfseal-slate.jpg" alt="" draggable="false" />
            <span className="apv-photo-tint" />
            <span className="apv-photo-pill"><i className="apv-dot" /> BOPP BAGS</span>
            <span className="apv-sheen" />
          </figure>

          <article className="apv-use apv-use-1">
            <span className="apv-use-icon"><Store size={16} strokeWidth={2.2} /></span>
            <span className="apv-use-copy">
              <b>Retail</b>
              <small>Product packaging</small>
            </span>
            <span className="apv-use-num">01</span>
          </article>

          <article className="apv-use apv-use-2">
            <span className="apv-use-icon"><Archive size={16} strokeWidth={2.2} /></span>
            <span className="apv-use-copy">
              <b>Storage</b>
              <small>Organise &amp; handle</small>
            </span>
            <span className="apv-use-num">02</span>
          </article>

          <article className="apv-use apv-use-3">
            <span className="apv-use-icon"><Briefcase size={16} strokeWidth={2.2} /></span>
            <span className="apv-use-copy">
              <b>Business</b>
              <small>Packaging use</small>
            </span>
            <span className="apv-use-num">03</span>
          </article>

          <span className="apv-chip apv-chip-1">RETAIL</span>
          <span className="apv-chip apv-chip-2">STORAGE</span>
          <span className="apv-chip apv-chip-3">BUSINESS</span>

          <span className="apv-spark apv-spark-a" />
          <span className="apv-spark apv-spark-b" />
        </div>
      </div>
    </div>
  );
}
