import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ArcList.css';

// Original clean-room take on reactbits' "Arc List" idea: titles fanned along a circular arc
// beside a crossfading image panel. Not their code — same concept, own trig.
//
// items: [{ id, title, sub?, href?, image?, tile? }]  (image = url, tile = React node fallback)
// Touch: the page keeps vertical scrolling over the list (touch-action: pan-y), so on phones a tap
// selects an item and a second tap opens it; there is no swipe.
const RADIUS = 210; // px, circle the titles sit on
const ANGLE_STEP = 0.26; // rad between neighbors
const HOVER_QUIET_MS = 350; // ignore hover right after wheel/keys so sliding items don't re-select
const WHEEL_STEP = 60; // accumulated wheel delta needed per step (trackpads send many tiny deltas)
const WHEEL_LOCK_MS = 220;
const SWALLOW_MS = 450; // after the last step, keep eating wheel events so inertia can't leak to the page

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

const ArcList = ({ items, className = '', onActivate, renderDetail }) => {
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(0);
  const rootRef = useRef(null);
  const lastInput = useRef(0);

  const select = (i) => {
    const next = clamp(i, 0, items.length - 1);
    selectedRef.current = next;
    setSelected(next);
  };

  // Native listener on the whole component (React's onWheel is passive, so preventDefault there
  // is ignored). Events are swallowed whenever the list can move that way, plus a short tail after
  // the last step so trackpad inertia doesn't scroll the page. At either end the page scrolls normally.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    let acc = 0;
    let lockedUntil = 0;
    let lastEvent = 0;
    let lastStep = 0;
    const onWheel = (e) => {
      const now = performance.now();
      if (now - lastEvent > 200) acc = 0;
      lastEvent = now;
      const dir = e.deltaY > 0 ? 1 : -1;
      const canMove = clamp(selectedRef.current + dir, 0, items.length - 1) !== selectedRef.current;
      if (!canMove && now - lastStep > SWALLOW_MS) return; // at an end: let the page scroll
      e.preventDefault();
      if (!canMove || now < lockedUntil) return;
      acc += e.deltaY;
      if (Math.abs(acc) < WHEEL_STEP) return;
      acc = 0;
      lastStep = now;
      lockedUntil = now + WHEEL_LOCK_MS;
      lastInput.current = now;
      select(selectedRef.current + dir);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [items.length]);

  const onKeyDown = (e) => {
    const keys = { ArrowDown: selected + 1, ArrowUp: selected - 1, Home: 0, End: items.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      lastInput.current = performance.now();
      select(keys[e.key]);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onActivate?.(items[selected]);
    }
  };

  const positioned = useMemo(() => items.map((item, i) => {
    const d = i - selected;
    const theta = d * ANGLE_STEP;
    const x = -RADIUS * (1 - Math.cos(theta));
    const y = RADIUS * Math.sin(theta);
    const scale = Math.max(1 - Math.abs(d) * 0.08, 0.6);
    const opacity = Math.max(1 - Math.abs(d) * 0.3, 0);
    return { ...item, i, theta, x, y, scale, opacity };
  }), [items, selected]);

  const onItemMove = (e, i) => {
    if (e.pointerType !== 'mouse') return;
    if (!e.movementX && !e.movementY) return; // synthetic move fired by layout shift
    if (performance.now() - lastInput.current < HOVER_QUIET_MS) return;
    if (i !== selectedRef.current) select(i);
  };

  const onItemClick = (e, item) => {
    if (item.i !== selected) {
      e.preventDefault(); // first tap/click only selects (touch has no hover)
      select(item.i);
      return;
    }
    if (!item.href) onActivate?.(item);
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

      <nav
        className="arc-list-wheel"
        aria-label="Categories"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {positioned.map((item) => {
          const active = item.i === selected;
          const Tag = item.href ? Link : 'button';
          const props = item.href ? { to: item.href } : { type: 'button' };
          return (
            <Tag
              key={item.id ?? item.i}
              {...props}
              tabIndex={-1}
              aria-current={active ? 'true' : undefined}
              className={`arc-list-item${active ? ' is-active' : ''}`}
              style={{
                transform: `translate3d(${item.x}px, ${item.y}px, 0) translateY(-50%) rotate(${item.theta}rad) scale(${item.scale})`,
                opacity: item.opacity,
                pointerEvents: item.opacity < 0.05 ? 'none' : undefined,
              }}
              onPointerMove={(e) => onItemMove(e, item.i)}
              onClick={(e) => onItemClick(e, item)}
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
