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
const WHEEL_LOCK_MS = 180;

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

const ArcList = ({ items, className = '', onActivate }) => {
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(0);
  const wheelRef = useRef(null);
  const lastInput = useRef(0);

  const select = (i) => {
    const next = clamp(i, 0, items.length - 1);
    selectedRef.current = next;
    setSelected(next);
  };

  // Native listener: React's onWheel is passive, so preventDefault there is ignored.
  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return undefined;
    let locked = false;
    let timer;
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) < 4) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = clamp(selectedRef.current + dir, 0, items.length - 1);
      if (next === selectedRef.current) return; // at either end: let the page scroll
      e.preventDefault();
      if (locked) return;
      locked = true;
      lastInput.current = performance.now();
      select(next);
      timer = setTimeout(() => { locked = false; }, WHEEL_LOCK_MS);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      clearTimeout(timer);
    };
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
    <div className={`arc-list ${className}`}>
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
        ref={wheelRef}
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
    </div>
  );
};

export default ArcList;
