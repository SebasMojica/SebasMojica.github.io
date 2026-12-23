import React, { useMemo } from 'react';

// Generated stand-in for a category image: a faint field of category-flavored characters
// behind a big mark. Replace by setting `image` on the category in data/projects.js.
const STYLE = {
  'ai-security': { mark: '!AI', chars: '01{}<>▒░' },
  cyber: { mark: '#SEC', chars: '#!$%/\\:;01' },
  ai: { mark: 'λ', chars: '∑λ∂∇01.' },
  software: { mark: '</>', chars: '{}()[];=>_' },
};

const ROWS = 18;
const COLS = 26;

const field = (chars, seed) => {
  let x = seed;
  const rnd = () => (x = (x * 1664525 + 1013904223) % 4294967296) / 4294967296;
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => chars[Math.floor(rnd() * chars.length)]).join(' ')
  ).join('\n');
};

const CategoryTile = ({ id, label, count }) => {
  const { mark, chars } = STYLE[id] ?? { mark: '{ }', chars: '01' };
  const text = useMemo(() => field(chars, id.length * 7919 + 13), [chars, id]);
  return (
    <div className="category-tile">
      <pre className="category-tile-field">{text}</pre>
      <div className="category-tile-body">
        <div className="category-tile-mark">{mark}</div>
        <div className="category-tile-label">{label}</div>
        {count != null && <div className="category-tile-count">{count} {count === 1 ? 'project' : 'projects'}</div>}
      </div>
    </div>
  );
};

export default CategoryTile;
