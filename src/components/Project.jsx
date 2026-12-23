import React from 'react';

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

export default Project;
