import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';

// Placeholder landing page; the final hero is being designed separately.
const LandingPage = () => (
  <main className="wrap">
    <section className="hero">
      <p className="prompt">whoami</p>
      <h1>
        Sebastian Mojica<span>.</span>
      </h1>
      <p className="lede">
        Computer Science graduate and M.S. Cyber Security student at the University of San Diego. I build
        detection pipelines, break things in a lab, and engineer agentic AI for security work.
      </p>
      <div className="row">
        <Link className="btn" to="/work">See my work</Link>
        <Link className="btn ghost" to="/resume">Resume</Link>
      </div>
    </section>

    <section className="section">
      <p className="prompt">featured</p>
      <div className="grid">
        {projects.filter((p) => p.featured).map((p) => (
          <Link key={p.id} to={`/work#${p.id}`} className="card" style={{ color: 'inherit' }}>
            <div className="meta">{p.category}</div>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
          </Link>
        ))}
      </div>
    </section>
  </main>
);

export default LandingPage;
