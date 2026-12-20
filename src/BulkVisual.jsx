import React, { useEffect, useRef } from 'react';
import { Package, ArrowUpRight } from 'lucide-react';

/**
 * Bulk Requirements hero visual — a floating BOPP bag photo card with an
 * overlapping navy order-summary card, live status pill, rotating orbit rings,
 * category chips and a pointer parallax tilt.
 * Purely decorative (aria-hidden); every label is existing ABHI PACKAGING copy.
 */
export default function BulkVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--blk-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--blk-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--blk-ry', `${ty.toFixed(2)}deg`);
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
    <div className="blk" ref={stageRef} aria-hidden="true">
      <span className="blk-glow" />
      <span className="blk-dots" />
      <div className="blk-parallax" ref={wrapRef}>
        <div className="blk-inner">
          <span className="blk-ring blk-ring-a"><i className="blk-orbit-dot" /></span>
          <span className="blk-ring blk-ring-b"><i className="blk-orbit-dot blk-orbit-dot-b" /></span>

          <div className="blk-photo-wrap">
            <span className="blk-back" />
            <figure className="blk-photo">
              <img src="/images/bopp-selfseal-neon.jpg" alt="" draggable="false" />
              <span className="blk-photo-shade" />
              <span className="blk-pill"><i className="blk-dot" /> BULK REQUIREMENTS</span>
              <span className="blk-sheen" />
            </figure>
          </div>

          <article className="blk-sum">
            <span className="blk-sum-icon"><Package size={20} strokeWidth={2.2} /></span>
            <span className="blk-sum-copy">
              <b>BOPP bags</b>
              <small>Business &amp; bulk enquiries</small>
            </span>
            <span className="blk-sum-arrow"><ArrowUpRight size={16} strokeWidth={2.2} /></span>
            <span className="blk-sum-sheen" />
          </article>

          <span className="blk-status"><i className="blk-live" /> Talk to the team directly</span>

          <span className="blk-chip blk-chip-1">BULK ORDERS</span>
          <span className="blk-chip blk-chip-2"><i className="blk-ping" /> BOPP BAGS</span>
          <span className="blk-chip blk-chip-3">BUSINESS</span>

          <span className="blk-spark blk-spark-a" />
          <span className="blk-spark blk-spark-b" />
        </div>
      </div>
    </div>
  );
}
