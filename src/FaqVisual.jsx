import React, { useEffect, useRef } from 'react';
import { MessageCircleQuestion, Plus, Minus } from 'lucide-react';

/**
 * Packaging FAQs hero visual — a floating FAQ accordion card with the first
 * question open (its real answer shown) and the next two questions collapsed,
 * plus a live status pill, rotating orbit rings, category chips and a pointer
 * parallax tilt. Purely decorative (aria-hidden); every label is existing
 * ABHI PACKAGING copy.
 */
export default function FaqVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--fqv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--fqv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--fqv-ry', `${ty.toFixed(2)}deg`);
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
    <div className="fqv" ref={stageRef} aria-hidden="true">
      <span className="fqv-glow" />
      <span className="fqv-dots" />
      <div className="fqv-parallax" ref={wrapRef}>
        <div className="fqv-inner">
          <span className="fqv-ring fqv-ring-a"><i className="fqv-orbit-dot" /></span>
          <span className="fqv-ring fqv-ring-b"><i className="fqv-orbit-dot fqv-orbit-dot-b" /></span>

          <div className="fqv-card-wrap">
            <span className="fqv-back" />
            <article className="fqv-card">
              <header className="fqv-head">
                <span className="fqv-icon"><MessageCircleQuestion size={19} strokeWidth={2.2} /></span>
                <span className="fqv-head-copy">
                  <small>FAQS</small>
                  <b>Common questions.</b>
                </span>
              </header>
              <div className="fqv-body">
                <div className="fqv-item fqv-item-open">
                  <div className="fqv-q">
                    <b>What does ABHI PACKAGING manufacture?</b>
                    <span className="fqv-toggle"><Minus size={12} strokeWidth={3} /></span>
                  </div>
                  <p className="fqv-a">ABHI PACKAGING manufactures BOPP bags.</p>
                </div>
                <div className="fqv-item">
                  <div className="fqv-q">
                    <b>How can I contact the team?</b>
                    <span className="fqv-toggle"><Plus size={12} strokeWidth={3} /></span>
                  </div>
                </div>
                <div className="fqv-item">
                  <div className="fqv-q">
                    <b>Where is ABHI PACKAGING based?</b>
                    <span className="fqv-toggle"><Plus size={12} strokeWidth={3} /></span>
                  </div>
                </div>
                <div className="fqv-item">
                  <div className="fqv-q">
                    <b>Can I ask for product details?</b>
                    <span className="fqv-toggle"><Plus size={12} strokeWidth={3} /></span>
                  </div>
                </div>
              </div>
              <span className="fqv-sheen" />
            </article>
          </div>

          <span className="fqv-status"><i className="fqv-live" /> Still have a question?</span>

          <span className="fqv-chip fqv-chip-1">FAQS</span>
          <span className="fqv-chip fqv-chip-2">SUPPORT</span>
          <span className="fqv-chip fqv-chip-3">BOPP BAGS</span>

          <span className="fqv-spark fqv-spark-a" />
          <span className="fqv-spark fqv-spark-b" />
        </div>
      </div>
    </div>
  );
}
