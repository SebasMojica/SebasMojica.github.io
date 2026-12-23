import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import FaultyTerminal from './bits/FaultyTerminal.jsx';
import GlitchText from './bits/GlitchText.jsx';
import ScrollReveal from './bits/ScrollReveal.jsx';
import SpotlightCard from './bits/SpotlightCard.jsx';
import useFancy from './useFancy.js';

// Placeholder landing page; the final hero is being designed separately.
const LandingPage = () => {
  const fancy = useFancy();
  return (
    <main className="wrap">
      <section className="hero">
        {fancy && (
          <div className="hero-bg" aria-hidden="true">
            <FaultyTerminal tint="#d58f57" brightness={0.7} scanlineIntensity={0.4} curvature={0.1} mouseStrength={0.3} />
          </div>
        )}
        <div className="hero-body">
          <p className="prompt">whoami</p>
          <h1>
            <GlitchText trigger="hover" speed={0.6} intensity={0.5} className="hero-glitch">
              Sebastian Mojica
            </GlitchText>
            <span>.</span>
          </h1>
          <ScrollReveal mode="enter" containerClassName="lede" baseOpacity={0} enableBlur={false}>
            Computer Science graduate and M.S. Cyber Security student at the University of San Diego. I build
            detection pipelines, break things in a lab, and engineer agentic AI for security work.
          </ScrollReveal>
          <div className="row">
            <Link className="btn" to="/work">See my work</Link>
            <Link className="btn ghost" to="/resume">Resume</Link>
          </div>
        </div>
      </section>

      <section className="section">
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
      </section>
    </main>
  );
};

export default LandingPage;
