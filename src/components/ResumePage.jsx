import React from 'react';
import DecryptedText from './bits/DecryptedText.jsx';

const PDF = '/files/Sebastian_Mojica_Resume_2026.pdf';

const ResumePage = () => (
  <main className="wrap">
    <p className="prompt">resume</p>
    <h1><DecryptedText text="Resume" animateOn="view" speed={60} /></h1>
    <div className="row">
      <a className="btn" href={PDF} download>Download PDF</a>
      <a className="btn ghost" href="/files/Sebastian_Mojica_Resume_2026_Extended.docx" download>Download extended (.docx)</a>
      <a className="btn ghost" href={PDF} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
    </div>
    <iframe className="pdf-frame" src={PDF} title="Sebastian Mojica resume (PDF)" />
  </main>
);

export default ResumePage;
