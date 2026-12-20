import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

/**
 * Enquiry Checklist hero visual — a floating checklist card with the three
 * existing checklist points, animated tick badges and progress bar, live
 * status pill, rotating orbit rings, category chips and a pointer parallax tilt.
 * Purely decorative (aria-hidden); every label is existing ABHI PACKAGING copy.
 */
export default function ChecklistVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--ckv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--ckv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--ckv-ry', `${ty.toFixed(2)}deg`);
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
    <div className="ckv" ref={stageRef} aria-hidden="true">
      <span className="ckv-glow" />
      <span className="ckv-dots" />
      <div className="ckv-parallax" ref={wrapRef}>
        <div className="ckv-inner">
          <span className="ckv-ring ckv-ring-a"><i className="ckv-orbit-dot" /></span>
          <span className="ckv-ring ckv-ring-b"><i className="ckv-orbit-dot ckv-orbit-dot-b" /></span>

          <div className="ckv-card-wrap">
            <span className="ckv-back" />
            <article className="ckv-card">
              <header className="ckv-head">
                <span className="ckv-eyebrow"><i className="ckv-dot" /> ENQUIRY CHECKLIST</span>
                <b className="ckv-title">Before you get in touch.</b>
              </header>
              <div className="ckv-body">
                <ul className="ckv-list">
                  <li className="ckv-item">
                    <span className="ckv-check"><Check size={15} strokeWidth={3} /></span>
                    <span className="ckv-copy">
                      <small>CHECK 01</small>
                      <b>Your contact details</b>
                      <em>Name and phone number ready</em>
                    </span>
                  </li>
                  <li className="ckv-item">
                    <span className="ckv-check"><Check size={15} strokeWidth={3} /></span>
                    <span className="ckv-copy">
                      <small>CHECK 02</small>
                      <b>Your requirement</b>
                      <em>BOPP bag requirement &amp; product details</em>
                    </span>
                  </li>
                  <li className="ckv-item">
                    <span className="ckv-check"><Check size={15} strokeWidth={3} /></span>
                    <span className="ckv-copy">
                      <small>CHECK 03</small>
                      <b>Your preferred channel</b>
                      <em>Phone or WhatsApp</em>
                    </span>
                  </li>
                </ul>
                <div className="ckv-progress"><i /></div>
              </div>
              <span className="ckv-sheen" />
            </article>
          </div>

          <span className="ckv-status"><i className="ckv-live" /> Prepare your packaging enquiry</span>

          <span className="ckv-chip ckv-chip-1">CHECKLIST</span>
          <span className="ckv-chip ckv-chip-2">ENQUIRY</span>
          <span className="ckv-chip ckv-chip-3">BOPP BAGS</span>

          <span className="ckv-spark ckv-spark-a" />
          <span className="ckv-spark ckv-spark-b" />
        </div>
      </div>
    </div>
  );
}
