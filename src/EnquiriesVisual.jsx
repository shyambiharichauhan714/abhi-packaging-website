import React, { useEffect, useRef } from 'react';
import { MessageCircle, Phone, Send } from 'lucide-react';

/**
 * Business Enquiries hero visual — an animated messaging window: a floating
 * chat card with the existing enquiry conversation, a BOPP bag photo
 * attachment, live status pill, rotating orbit rings, channel chips and a
 * pointer parallax tilt.
 * Purely decorative (aria-hidden); every label is existing ABHI PACKAGING copy.
 */
export default function EnquiriesVisual() {
  const stageRef = useRef(null);
  const wrapRef = useRef(null);

  // Scale the fixed 460x500 design stage down when the hero column narrows.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--eqv-s', String(Math.min(1, width / 460)));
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
      wrap.style.setProperty('--eqv-rx', `${tx.toFixed(2)}deg`);
      wrap.style.setProperty('--eqv-ry', `${ty.toFixed(2)}deg`);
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
    <div className="eqv" ref={stageRef} aria-hidden="true">
      <span className="eqv-glow" />
      <span className="eqv-dots" />
      <div className="eqv-parallax" ref={wrapRef}>
        <div className="eqv-inner">
          <span className="eqv-ring eqv-ring-a"><i className="eqv-orbit-dot" /></span>
          <span className="eqv-ring eqv-ring-b"><i className="eqv-orbit-dot eqv-orbit-dot-b" /></span>

          <div className="eqv-card-wrap">
            <span className="eqv-back" />
            <article className="eqv-card">
              <header className="eqv-head">
                <span className="eqv-avatar"><MessageCircle size={19} strokeWidth={2.2} /></span>
                <span className="eqv-head-copy">
                  <b>ABHI PACKAGING</b>
                  <small><i className="eqv-online" /> Business enquiries</small>
                </span>
                <span className="eqv-head-btn"><Phone size={15} strokeWidth={2.2} /></span>
              </header>

              <div className="eqv-chat">
                <div className="eqv-msg eqv-msg-in">Hello ABHI PACKAGING, I would like to enquire about BOPP bags.</div>
                <figure className="eqv-attach">
                  <img src="/images/bopp-selfseal-flatlay.jpg" alt="" draggable="false" />
                  <figcaption><i /> BOPP BAGS</figcaption>
                </figure>
                <div className="eqv-msg eqv-msg-out">Share your requirement and the team will guide you.</div>
              </div>

              <footer className="eqv-foot">
                <span className="eqv-input">Tell us about your requirement</span>
                <span className="eqv-send"><Send size={14} strokeWidth={2.2} /></span>
              </footer>
              <span className="eqv-sheen" />
            </article>
          </div>

          <span className="eqv-status"><i className="eqv-live" /> Phone &amp; WhatsApp enquiries</span>

          <span className="eqv-chip eqv-chip-1">PHONE</span>
          <span className="eqv-chip eqv-chip-2"><i className="eqv-ping" /> WHATSAPP</span>
          <span className="eqv-chip eqv-chip-3">ENQUIRIES</span>

          <span className="eqv-spark eqv-spark-a" />
          <span className="eqv-spark eqv-spark-b" />
        </div>
      </div>
    </div>
  );
}
