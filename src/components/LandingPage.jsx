import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import FaultyTerminal from './bits/FaultyTerminal.jsx';
import GlitchText from './bits/GlitchText.jsx';
import ScrollReveal from './bits/ScrollReveal.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';
import useFancy from './useFancy.js';

// Placeholder landing page; the final hero is being designed separately.
const facts = [
  ['Education', 'M.S. Cyber Security, University of San Diego'],
  ['Experience', 'AI & Cybersecurity Engineer, Adversys'],
  ['Focus', 'AI security · Detection · Forensics'],
];

const LandingPage = () => {
  const fancy = useFancy();
  return (
    <main className="home">
      <section className="hero">
        {fancy && (
          <div className="hero-bg" aria-hidden="true">
            <FaultyTerminal tint="#d58f57" brightness={0.8} scanlineIntensity={0.4} curvature={0.1} mouseStrength={0.3} />
          </div>
        )}
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-body">
          <p className="eyebrow">AI Security · Detection Engineering</p>
          <h1>
            <GlitchText trigger="hover" speed={0.6} intensity={0.5} className="hero-glitch">
              Sebastian Mojica
            </GlitchText>
          </h1>
          <p className="hero-role">Cybersecurity engineer building and breaking AI-driven security systems.</p>
          <p className="hero-sub">
            Computer Science graduate and M.S. Cyber Security student at the University of San Diego. I map attack
            surfaces, build detection pipelines, and reconstruct incidents through forensics.
          </p>
          <div className="row">
            <Link className="btn" to="/work">View my work</Link>
            <Link className="btn ghost" to="/resume">Resume</Link>
          </div>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap statement">
        <ScrollReveal containerClassName="statement-text" baseOpacity={0.15} blurStrength={3}>
          I work across the full attack-and-defend cycle, from exploiting services to building the detection that
          catches them, and now engineering agentic AI for security work.
        </ScrollReveal>
      </section>

      <section className="wrap section">
        <p className="prompt">featured</p>
        <div className="grid">
          {projects.filter((p) => p.featured).map((p) => (
            <SpotlightCard key={p.id} className="sc" spotlightColor="#d58f57" style={{ '--spotlight-card-surface': 'var(--bg-2)' }}>
              <Link to={`/work/${p.category}#${p.id}`} className="sc-link">
                <div className="meta">{p.category}</div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
              </Link>
            </SpotlightCard>
          ))}
        </div>
        <div className="row" style={{ marginTop: 28 }}>
          <Link className="btn ghost" to="/work">All projects →</Link>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
