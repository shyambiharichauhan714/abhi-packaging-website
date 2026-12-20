import React, { useEffect, useRef } from 'react';

/**
 * BOPP Packaging Guide hero visual — a floating guide card with a real BOPP
 * bag photo cover, the guide chapters (Basics / Use / Enquiry), live status
 * pill, rotating orbit rings, category chips and a pointer parallax tilt.
 * Purely decorative (aria-hidden); every label is existing ABHI PACKAGING copy.
 */
export default function GuideVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--gdv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--gdv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--gdv-ry', `${ty.toFixed(2)}deg`);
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
    <div className="gdv" ref={stageRef} aria-hidden="true">
      <span className="gdv-glow" />
      <span className="gdv-dots" />
      <div className="gdv-parallax" ref={wrapRef}>
        <div className="gdv-inner">
          <span className="gdv-ring gdv-ring-a"><i className="gdv-orbit-dot" /></span>
          <span className="gdv-ring gdv-ring-b"><i className="gdv-orbit-dot gdv-orbit-dot-b" /></span>

          <div className="gdv-card-wrap">
            <span className="gdv-back" />
            <article className="gdv-card">
              <div className="gdv-cover">
                <img src="/images/bopp-selfseal-moody.jpg" alt="" draggable="false" />
                <span className="gdv-cover-shade" />
                <span className="gdv-pill"><i className="gdv-dot" /> UNDERSTANDING BOPP</span>
              </div>
              <div className="gdv-body">
                <span className="gdv-eyebrow">PACKAGING GUIDE</span>
                <b className="gdv-title">BOPP packaging</b>
                <div className="gdv-list">
                  <div className="gdv-row">
                    <span className="gdv-num">01</span>
                    <span className="gdv-row-copy"><small>BASICS</small><b>What does BOPP mean?</b></span>
                  </div>
                  <div className="gdv-row">
                    <span className="gdv-num">02</span>
                    <span className="gdv-row-copy"><small>USE</small><b>Why BOPP is used</b></span>
                  </div>
                  <div className="gdv-row">
                    <span className="gdv-num">03</span>
                    <span className="gdv-row-copy"><small>ENQUIRY</small><b>Enquire with ABHI PACKAGING</b></span>
                  </div>
                </div>
              </div>
              <span className="gdv-sheen" />
            </article>
          </div>

          <span className="gdv-status"><i className="gdv-live" /> BOPP packaging basics</span>

          <span className="gdv-chip gdv-chip-1">BOPP FILM</span>
          <span className="gdv-chip gdv-chip-2"><i className="gdv-ping" /> PACKAGING GUIDE</span>
          <span className="gdv-chip gdv-chip-3">BOPP BAGS</span>

          <span className="gdv-spark gdv-spark-a" />
          <span className="gdv-spark gdv-spark-b" />
        </div>
      </div>
    </div>
  );
}
