import React, { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { categories, projects } from '../data/projects.js';
import DecryptedText from './bits/DecryptedText.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';
import Project from './Project.jsx';

const CategoryPage = () => {
  const { category } = useParams();
  const { hash } = useLocation();
  const target = hash.slice(1);
  const i = categories.findIndex((c) => c.id === category);

  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' });
  }, [target, category]);

  if (i < 0) return <Navigate to="/work" replace />;

  const cat = categories[i];
  const prev = categories[(i + categories.length - 1) % categories.length];
  const next = categories[(i + 1) % categories.length];
  const items = projects.filter((p) => p.category === cat.id);

  return (
    <main className="wrap">
      <p className="prompt">
        <Link to="/work">work</Link>/{cat.id}
      </p>
      <h1><DecryptedText key={cat.id} text={cat.label} animateOn="view" speed={60} /></h1>
      <p className="lede">{cat.blurb} Expand any entry for details.</p>
      <div style={{ marginTop: 32 }}>
        {items.map((p) => (
          <SpotlightCard key={p.id} className="sc project-sc" spotlightColor="#d58f57" style={{ '--spotlight-card-surface': 'var(--bg-2)' }}>
            <Project p={p} open={p.id === target} />
          </SpotlightCard>
        ))}
      </div>
      <nav className="cat-nav" aria-label="Other categories">
        <Link to={`/work/${prev.id}`}>← {prev.label}</Link>
        <Link to="/work">All categories</Link>
        <Link to={`/work/${next.id}`}>{next.label} →</Link>
      </nav>
    </main>
  );
};

export default CategoryPage;
