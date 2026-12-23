import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { categories, projects } from '../data/projects.js';
import DecryptedText from './bits/DecryptedText.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';

const Project = ({ p, open }) => (
  <details className="project" id={p.id} open={open || undefined}>
    <summary>
      <h3>{p.title}</h3>
      <p>{p.blurb}</p>
      <ul className="chips">
        {p.year && <li className="chip">{p.year}</li>}
        {p.tech.map((t) => (
          <li key={t} className="chip">{t}</li>
        ))}
      </ul>
    </summary>
    <div className="body">
      {p.sections.map((s) => (
        <div key={s.h}>
          <h4>{s.h}</h4>
          {s.p && <p>{s.p}</p>}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {p.images && (
        <div className="shots">
          {p.images.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" />
          ))}
        </div>
      )}
      {(p.github || p.download) && (
        <div className="row actions">
          {p.github && (
            <a className="btn ghost" href={p.github} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
          )}
          {p.download && <a className="btn ghost" href={p.download} download>Download lab report</a>}
        </div>
      )}
    </div>
  </details>
);

const WorkPage = () => {
  const [filter, setFilter] = useState('all');
  const { hash } = useLocation();
  const target = hash.slice(1);

  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView({ block: 'start' });
  }, [target]);

  const shown = projects.filter((p) => filter === 'all' || p.category === filter);

  return (
    <main className="wrap">
      <p className="prompt">work</p>
      <h1><DecryptedText text="Projects & labs" animateOn="view" speed={60} /></h1>
      <p className="lede">
        AI security research, detection engineering, forensics, and the software that got me here. Expand any
        entry for details.
      </p>
      <div className="chips filters" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c.id} className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
          </button>
        ))}
      </div>
      {shown.map((p) => (
        <SpotlightCard key={p.id} className="sc project-sc" spotlightColor="#d58f57" style={{ '--spotlight-card-surface': 'var(--bg-2)' }}>
          <Project p={p} open={p.id === target} />
        </SpotlightCard>
      ))}
    </main>
  );
};

export default WorkPage;
