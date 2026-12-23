import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ArcList.css';

// Original clean-room take on reactbits' "Arc List" idea: titles fanned along a circular arc
// beside a crossfading image panel. Not their code — same concept, own trig.
//
// items: [{ id, title, sub?, href?, image?, tile? }]  (image = url, tile = React node fallback)
//
// Motion: `target` (where the list wants to be) follows the wheel continuously and snaps to a whole
// item when the wheel goes idle; `pos` chases `target` every frame. Item transforms are written
// straight to the DOM from the animation loop, so React only re-renders when the selected item changes.
// Touch: the page keeps vertical scrolling over the list; tap selects, a second tap opens.
const RADIUS = 210; // px, circle the titles sit on
const ANGLE_STEP = 0.26; // rad between neighbors
const WHEEL_PX_PER_STEP = 100; // one mouse-wheel notch moves one item
const SNAP_IDLE_MS = 110; // snap to the nearest item this long after the last wheel event
const SMOOTHING = 14; // higher = snappier follow
const HOVER_QUIET_MS = 350; // ignore hover right after wheel/keys so sliding items don't re-select
const SWALLOW_MS = 450; // after moving, keep eating wheel events so inertia can't leak to the page

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

const ArcList = ({ items, className = '', onActivate, renderDetail }) => {
  const last = items.length - 1;
  const [selected, setSelected] = useState(0);
  const rootRef = useRef(null);
  const itemRefs = useRef([]);
  const pos = useRef(0);
  const target = useRef(0);
  const raf = useRef(0);
  const frameTime = useRef(0);
  const snapTimer = useRef(0);
  const lastInput = useRef(0);
  const reduceMotion = useRef(false);

  const place = useCallback(() => {
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos.current;
      const theta = d * ANGLE_STEP;
      const x = -RADIUS * (1 - Math.cos(theta));
      const y = RADIUS * Math.sin(theta);
      const scale = Math.max(1 - Math.abs(d) * 0.08, 0.6);
      const opacity = Math.max(1 - Math.abs(d) * 0.3, 0);
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translateY(-50%) rotate(${theta}rad) scale(${scale})`;
      el.style.opacity = opacity;
      el.style.pointerEvents = opacity < 0.05 ? 'none' : '';
    });
  }, []);

  // keep the DOM in sync after any React render (React no longer owns transform/opacity)
  useLayoutEffect(() => { place(); });

  const step = useCallback((now) => {
    const dt = Math.min((now - frameTime.current) / 1000, 0.05);
    frameTime.current = now;
    const k = reduceMotion.current ? 1 : 1 - Math.exp(-dt * SMOOTHING);
    pos.current += (target.current - pos.current) * k;
    if (Math.abs(target.current - pos.current) < 0.002) pos.current = target.current;
    place();
    raf.current = pos.current === target.current ? 0 : requestAnimationFrame(step);
  }, [place]);

  const moveTo = useCallback((value) => {
    target.current = clamp(value, 0, last);
    setSelected(Math.round(target.current));
    if (!raf.current) {
      frameTime.current = performance.now();
      raf.current = requestAnimationFrame(step);
    }
  }, [last, step]);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(snapTimer.current);
      raf.current = 0;
    };
  }, []);

  // Native listener on the whole component (React's onWheel is passive, so preventDefault there is
  // ignored). Events are swallowed whenever the list can move that way, plus a short tail after the
  // last movement so trackpad inertia doesn't scroll the page. At either end the page scrolls normally.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    let lastMove = 0;
    const onWheel = (e) => {
      const dy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
      if (!dy) return;
      const now = performance.now();
      const atEnd = (dy > 0 && target.current >= last) || (dy < 0 && target.current <= 0);
      if (atEnd && now - lastMove > SWALLOW_MS) return; // let the page scroll
      e.preventDefault();
      if (atEnd) return;
      lastMove = lastInput.current = now;
      moveTo(target.current + dy / WHEEL_PX_PER_STEP);
      clearTimeout(snapTimer.current);
      snapTimer.current = setTimeout(() => moveTo(Math.round(target.current)), SNAP_IDLE_MS);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [last, moveTo]);

  const onKeyDown = (e) => {
    const cur = Math.round(target.current);
    const keys = { ArrowDown: cur + 1, ArrowUp: cur - 1, Home: 0, End: last };
    if (e.key in keys) {
      e.preventDefault();
      lastInput.current = performance.now();
      moveTo(keys[e.key]);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onActivate?.(items[cur]);
    }
  };

  const onItemMove = (e, i) => {
    if (e.pointerType !== 'mouse') return;
    if (!e.movementX && !e.movementY) return; // synthetic move fired by layout shift
    if (performance.now() - lastInput.current < HOVER_QUIET_MS) return;
    if (i !== Math.round(target.current)) moveTo(i);
  };

  const onItemClick = (e, i) => {
    if (i !== selected) {
      e.preventDefault(); // first tap/click only selects (touch has no hover)
      moveTo(i);
      return;
    }
    if (!items[i].href) onActivate?.(items[i]);
  };

  return (
    <div ref={rootRef} className={`arc-list ${className}`}>
      <div className="arc-list-frame" aria-hidden="true">
        {items.map((item, i) => (
          <div key={item.id ?? i} className="arc-list-layer" style={{ opacity: i === selected ? 1 : 0 }}>
            {item.image ? (
              <div
                className="arc-list-plate"
                style={{ backgroundImage: `url(${item.image})`, transform: `scale(${i === selected ? 1 : 1.12})` }}
              />
            ) : (
              <div className="arc-list-plate" style={{ transform: `scale(${i === selected ? 1 : 1.12})` }}>
                {item.tile}
              </div>
            )}
          </div>
        ))}
      </div>

      <nav className="arc-list-wheel" aria-label="Categories" tabIndex={0} onKeyDown={onKeyDown}>
        {items.map((item, i) => {
          const active = i === selected;
          const Tag = item.href ? Link : 'button';
          const props = item.href ? { to: item.href } : { type: 'button' };
          return (
            <Tag
              key={item.id ?? i}
              {...props}
              ref={(el) => { itemRefs.current[i] = el; }}
              tabIndex={-1}
              aria-current={active ? 'true' : undefined}
              className={`arc-list-item${active ? ' is-active' : ''}`}
              onPointerMove={(e) => onItemMove(e, i)}
              onClick={(e) => onItemClick(e, i)}
            >
              <span className="arc-list-title">{item.title}</span>
              {item.sub && <span className="arc-list-sub">{item.sub}</span>}
            </Tag>
          );
        })}
      </nav>

      {renderDetail && (
        <div key={items[selected]?.id} className="arc-list-detail" aria-live="polite">
          {renderDetail(items[selected])}
        </div>
      )}
    </div>
  );
};

export default ArcList;
