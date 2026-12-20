import React, { useEffect, useRef } from 'react';
import { MessageCircle, MapPin } from 'lucide-react';

/**
 * About page hero visual — an animated manufacturer profile scene:
 * a floating 3D identity card with a real BOPP bag photo, rotating orbit
 * rings, location chips and a business-enquiry tile.
 * Purely decorative (aria-hidden); all copy stays ABHI PACKAGING specific.
 */
export default function AboutVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--abt-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--abt-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--abt-ry', `${ty.toFixed(2)}deg`);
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
    <div className="abt" ref={stageRef} aria-hidden="true">
      <span className="abt-glow" />
      <span className="abt-dots" />
      <div className="abt-parallax" ref={wrapRef}>
        <div className="abt-inner">
          <span className="abt-ring abt-ring-a"><i className="abt-orbit-dot" /></span>
          <span className="abt-ring abt-ring-b"><i className="abt-orbit-dot abt-orbit-dot-b" /></span>

          <div className="abt-card-wrap">
            <span className="abt-back" />
            <article className="abt-card">
              <div className="abt-cover">
                <img src="/images/bopp-selfseal-studio.jpg" alt="" draggable="false" />
                <span className="abt-cover-tint" />
                <div className="abt-cover-top">
                  <span className="abt-pill abt-pill-glass"><i className="abt-dot" /> ABHI PACKAGING</span>
                  <span className="abt-pill abt-pill-orange">BOPP BAGS</span>
                </div>
              </div>
              <div className="abt-body">
                <span className="abt-kicker">ABOUT ABHI PACKAGING</span>
                <div className="abt-title">BOPP <em>bags</em></div>
                <span className="abt-rule" />
                <p className="abt-text">Manufacturer based in Vasai (East), Palghar, Maharashtra.</p>
              </div>
              <span className="abt-sheen" />
            </article>
          </div>

          <span className="abt-chip abt-chip-1"><i className="abt-ping" /> VASAI (EAST)</span>
          <span className="abt-chip abt-chip-2"><MapPin size={11} /> PALGHAR</span>
          <span className="abt-chip abt-chip-3">MAHARASHTRA</span>

          <div className="abt-tile">
            <span className="abt-tile-icon"><MessageCircle size={16} /></span>
            <span className="abt-tile-copy">
              <b>Business enquiries</b>
              <small><i className="abt-live" /> Phone &amp; WhatsApp</small>
            </span>
          </div>

          <span className="abt-spark abt-spark-a" />
          <span className="abt-spark abt-spark-b" />
        </div>
      </div>
    </div>
  );
}
