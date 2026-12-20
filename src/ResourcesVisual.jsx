import React, { useEffect, useRef } from 'react';
import { ClipboardList, MessageCircleQuestion, ArrowUpRight } from 'lucide-react';

/**
 * Resources landing hero visual — a floating stack of the three resource
 * cards (BOPP packaging guide, Enquiry checklist, Packaging FAQs) over an
 * orange depth sheet, with a live status pill, rotating orbit rings, category
 * chips and a pointer parallax tilt. Purely decorative (aria-hidden); every
 * label is existing ABHI PACKAGING copy.
 */
export default function ResourcesVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--rsv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--rsv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--rsv-ry', `${ty.toFixed(2)}deg`);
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
    <div className="rsv" ref={stageRef} aria-hidden="true">
      <span className="rsv-glow" />
      <span className="rsv-dots" />
      <div className="rsv-parallax" ref={wrapRef}>
        <div className="rsv-inner">
          <span className="rsv-ring rsv-ring-a"><i className="rsv-orbit-dot" /></span>
          <span className="rsv-ring rsv-ring-b"><i className="rsv-orbit-dot rsv-orbit-dot-b" /></span>

          <span className="rsv-back" />

          <div className="rsv-card-wrap rsv-card-1">
            <article className="rsv-card">
              <span className="rsv-thumb">
                <img src="/images/bopp-selfseal-moody.jpg" alt="" draggable="false" />
              </span>
              <span className="rsv-copy">
                <small>GUIDES</small>
                <b>BOPP packaging</b>
                <em>Understanding BOPP bags</em>
              </span>
              <span className="rsv-go"><ArrowUpRight size={14} strokeWidth={2.4} /></span>
              <span className="rsv-sheen" />
            </article>
          </div>

          <div className="rsv-card-wrap rsv-card-2">
            <article className="rsv-card">
              <span className="rsv-thumb rsv-thumb-icon"><ClipboardList size={21} strokeWidth={2.2} /></span>
              <span className="rsv-copy">
                <small>CHECKLIST</small>
                <b>Enquiry checklist</b>
                <em>Prepare your enquiry</em>
              </span>
              <span className="rsv-go"><ArrowUpRight size={14} strokeWidth={2.4} /></span>
              <span className="rsv-sheen" />
            </article>
          </div>

          <div className="rsv-card-wrap rsv-card-3">
            <article className="rsv-card">
              <span className="rsv-thumb rsv-thumb-icon"><MessageCircleQuestion size={21} strokeWidth={2.2} /></span>
              <span className="rsv-copy">
                <small>FAQS</small>
                <b>Packaging FAQs</b>
                <em>Common questions</em>
              </span>
              <span className="rsv-go"><ArrowUpRight size={14} strokeWidth={2.4} /></span>
              <span className="rsv-sheen" />
            </article>
          </div>

          <span className="rsv-status"><i className="rsv-live" /> PACKAGING RESOURCES</span>

          <span className="rsv-chip rsv-chip-1">RESOURCES</span>
          <span className="rsv-chip rsv-chip-2">GUIDES</span>
          <span className="rsv-chip rsv-chip-3">ABHI PACKAGING</span>

          <span className="rsv-spark rsv-spark-a" />
          <span className="rsv-spark rsv-spark-b" />
        </div>
      </div>
    </div>
  );
}
