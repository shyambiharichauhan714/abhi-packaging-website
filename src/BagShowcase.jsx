import React, { useEffect, useRef, useState } from 'react';

const MODES = [
  { id: 'stack', label: '3D Fanned Stack' },
  { id: 'garment', label: 'Garment Pack Demo' },
  { id: 'sizes', label: 'Size & Clarity Showcase' }
];

function Bag({ className = '', children }) {
  return (
    <div className={`abhi-bag${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}

export default function BagShowcase() {
  const [mode, setMode] = useState('stack');
  const stageRef = useRef(null);
  const wrapRef = useRef(null);
  const tiltRef = useRef(null);

  // Scale the fixed 460px stage down when the hero column is narrower.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      stage.style.setProperty('--abhi-s', String(Math.min(1, width / 460)));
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

  // Pointer parallax tilt on the 3D showcase layer.
  useEffect(() => {
    const wrap = wrapRef.current;
    const layer = tiltRef.current;
    if (!wrap || !layer) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const move = (event) => {
      const rect = wrap.getBoundingClientRect();
      const rx = -(((event.clientY - rect.top) / rect.height) - 0.5) * 14;
      const ry = (((event.clientX - rect.left) / rect.width) - 0.5) * 16;
      layer.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };
    const leave = () => {
      layer.style.transform = 'rotateX(0deg) rotateY(0deg)';
    };
    wrap.addEventListener('mousemove', move);
    wrap.addEventListener('mouseleave', leave);
    return () => {
      wrap.removeEventListener('mousemove', move);
      wrap.removeEventListener('mouseleave', leave);
    };
  }, []);

  const panelClass = (id) => `abhi-panel${mode !== id ? ' hidden-mode' : ''}`;

  return (
    <div className="abhi-showcase" ref={stageRef}>
      <div className="abhi-showcase-inner">
        <div className="abhi-showcase-wrap" ref={wrapRef}>
          <div className="abhi-mode-tabs" role="tablist" aria-label="BOPP bag showcase views">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                className={`abhi-mode-btn${mode === item.id ? ' active' : ''}`}
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="abhi-glow" />
          <div className="abhi-orbit" />

          <div className="abhi-parallax" ref={tiltRef}>
            {/* Mode 1: 3D Fanned Stack */}
            <div className={panelClass('stack')} aria-hidden={mode !== 'stack'}>
              <div
                className="abhi-floater f-left"
                style={{ left: 24, top: 36, width: 205, height: 285, '--dur': '7s' }}
              >
                <Bag>
                  <div className="abhi-flap"><div className="abhi-strip" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div
                className="abhi-floater f-right"
                style={{ right: 24, top: 44, width: 210, height: 295, '--dur': '6.4s' }}
              >
                <Bag>
                  <div className="abhi-flap"><div className="abhi-strip" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div
                className="abhi-floater f-main"
                style={{ position: 'relative', width: 240, height: 325, zIndex: 20, '--dur': '5.6s' }}
              >
                <Bag>
                  <div className="abhi-flap">PEEL &amp; SEAL FLAP<div className="abhi-strip" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div className="abhi-chip" style={{ top: 6, right: 16 }}>&#9679; BOPP BAGS</div>
              <div className="abhi-chip" style={{ bottom: 28, left: 12 }}>VASAI (EAST)</div>
              <div className="abhi-chip abhi-chip-orange" style={{ bottom: 4, right: 24 }}>BUSINESS ENQUIRIES</div>
            </div>

            {/* Mode 2: Garment Pack Demo */}
            <div className={panelClass('garment')} aria-hidden={mode !== 'garment'}>
              <div
                className="abhi-floater f-main"
                style={{ position: 'relative', width: 270, height: 350, '--dur': '5.8s' }}
              >
                <Bag className="abhi-bag-col">
                  <div className="abhi-flap">RESEALABLE ADHESIVE<div className="abhi-strip" /></div>
                  <div className="abhi-garment-body">
                    <div className="abhi-garment-card">
                      <span className="abhi-size-tag">SIZE L</span>
                      <div className="abhi-garment-label">
                        <div className="abhi-garment-kicker">RETAIL READY</div>
                        <div className="abhi-garment-title">PREMIUM TEE</div>
                      </div>
                      <span className="abhi-garment-seal">DUST-FREE SEAL</span>
                    </div>
                  </div>
                  <div className="abhi-sheen" />
                </Bag>
                <div className="abhi-chip abhi-chip-orange" style={{ top: -10, right: -20 }}>
                  &#10003; Peel &amp; Seal Strip
                </div>
              </div>
            </div>

            {/* Mode 3: Size & Clarity Showcase */}
            <div className={panelClass('sizes')} aria-hidden={mode !== 'sizes'}>
              <div
                className="abhi-floater f-left"
                style={{ left: 28, top: 24, width: 215, height: 295, '--dur': '6.2s' }}
              >
                <Bag>
                  <div className="abhi-flap"><div className="abhi-strip" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div
                className="abhi-floater f-right"
                style={{ right: 28, top: 56, width: 165, height: 235, zIndex: 15, '--dur': '5.4s' }}
              >
                <Bag>
                  <div className="abhi-flap"><div className="abhi-strip" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div
                className="abhi-floater f-main"
                style={{ right: 72, bottom: 18, width: 125, height: 165, zIndex: 25, '--dur': '4.9s' }}
              >
                <Bag>
                  <div className="abhi-flap abhi-flap-sm"><div className="abhi-strip abhi-strip-sm" /></div>
                  <div className="abhi-sheen" />
                </Bag>
              </div>
              <div className="abhi-chip" style={{ top: 4, left: 14 }}>High Clarity Film</div>
              <div className="abhi-chip" style={{ bottom: 28, left: 10 }}>Strong Side Seal</div>
              <div className="abhi-chip abhi-chip-orange" style={{ top: 18, right: 10 }}>Peel &amp; Seal Strip</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
