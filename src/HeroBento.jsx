import React, { useEffect, useRef } from 'react';

/**
 * Home hero visual — a clean, 21st.dev-style bento of live preview cards.
 * Purely decorative (aria-hidden); all copy stays ABHI PACKAGING specific.
 */
export default function HeroBento() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 540x520 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--hb-s', String(Math.min(1, width / 540)));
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

  // Pointer parallax tilt on the card grid.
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
      wrap.style.setProperty('--hb-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--hb-ry', `${ty.toFixed(2)}deg`);
    };
    const move = (event) => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ty = px * 12;
      tx = -py * 9;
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
    <div className="hb" ref={stageRef} aria-hidden="true">
      <span className="hb-glow" />
      <span className="hb-dots" />
      <div className="hb-parallax" ref={wrapRef}>
        <div className="hb-grid">
          <article className="hb-card hb-main">
            <img
              className="hb-main-img"
              src="/images/bopp-selfseal-neon.jpg"
              alt=""
              draggable="false"
            />
            <span className="hb-main-tint" />
            <span className="hb-main-sheen" />
            <div className="hb-main-top">
              <span className="hb-pill hb-pill-glass"><i className="hb-dot" /> BOPP BAGS</span>
              <span className="hb-pill hb-pill-orange">VASAI (EAST)</span>
            </div>
            <div className="hb-main-copy">
              <span className="hb-kicker">ABHI PACKAGING</span>
              <strong>BOPP<br /><em>Bags.</em></strong>
              <span className="hb-rule" />
              <small>BOPP bags manufacturer<br />Vasai (East), Palghar.</small>
            </div>
          </article>

          <article className="hb-card hb-enq">
            <div className="hb-enq-head">
              <span className="hb-live" /> BUSINESS ENQUIRIES
            </div>
            <div className="hb-enq-title">Let&rsquo;s talk <em>packaging.</em></div>
            <div className="hb-chat">
              <span className="hb-bubble hb-bubble-in">BOPP bag requirement</span>
              <span className="hb-bubble hb-bubble-out">Phone or WhatsApp</span>
            </div>
            <div className="hb-enq-foot">
              <span className="hb-avatar">AB</span>
              <span>
                <b>ABHI PACKAGING</b>
                <small>Business enquiries welcome</small>
              </span>
            </div>
          </article>

          <article className="hb-card hb-photo">
            <img
              src="/images/bopp-selfseal-flatlay.jpg"
              alt=""
              draggable="false"
            />
            <span className="hb-photo-tag">PRODUCT PHOTOS</span>
            <span className="hb-photo-arrow">&#8599;</span>
            <div className="hb-photo-cap">
              <span>BOPP BAGS</span>
              <b>Product gallery</b>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
