import React from 'react';
import DecryptedText from './bits/DecryptedText.jsx';
import { Link } from 'react-router-dom';

// Content from the 2026 resume.
const experience = [
  {
    when: '2025 – May 2026',
    title: 'AI & Cybersecurity Engineer, Adversys',
    text: 'Built agentic AI for a security-focused IDE that triages pentest findings, maps them to MITRE ATT&CK and the OWASP Top 10, and recommends fixes, backed by a FastAPI ingestion pipeline, Neo4j attack graphs, and ChromaDB RAG.',
  },
  {
    when: '2023 – Present',
    title: 'Cybersecurity home lab',
    text: 'Multi-VM network (Kali, Metasploitable, DVWA, pfSense) with VLANs, firewall rules, and Snort/Suricata IDS/IPS on the pfSense edge.',
  },
  {
    when: 'Expected May 2027',
    title: 'M.S. Cyber Security, University of San Diego',
    text: 'Incident Detection & Handling, Security Testing & Assessment, Applied Cryptography.',
  },
  {
    when: 'May 2026',
    title: 'B.A. Computer Science, University of San Diego',
    text: '',
  },
];

const skills = [
  ['AI security', 'Adversarial ML (poisoning, backdoors, evasion), OWASP ML Top 10, Google SAIF, red teaming generative AI'],
  ['ML & agents', 'PyTorch, scikit-learn, LangGraph, RAG, ChromaDB, OpenAI / Claude / Gemini / Ollama'],
  ['Detection & SIEM', 'Splunk, Wazuh, OpenSearch Alerting, Snort, Suricata, custom rules'],
  ['Forensics', 'Autopsy, Windows registry, Prefetch, LNK, PST, timeline reconstruction'],
  ['Offensive', 'Kali, Nmap, Metasploit, Burp Suite, Hashcat, John, Wireshark, OSINT'],
  ['Network & cloud', 'pfSense, VLANs, iptables, WireGuard, Active Directory, AWS EC2'],
  ['Languages & dev', 'Python, Java, C/C++, FastAPI, Flask, Neo4j, Next.js, Git'],
];

const AboutPage = () => (
  <main className="wrap">
    <p className="prompt">about</p>
    <div className="about-top">
      <img className="portrait" src="/images/sebas-taking-a-pic.webp" alt="Sebastian Mojica" />
      <div>
        <h1><DecryptedText text="Hi, I'm Sebastian." animateOn="view" speed={60} /></h1>
        <p className="lede">
          I work across the attack-and-defend cycle: mapping attack surfaces and exploiting services, building
          detection pipelines, and reconstructing incidents through disk forensics.
        </p>
        <p>
          Right now I&apos;m specializing in AI security: red teaming ML models through data poisoning and evasion,
          training models for malware and intrusion detection, and engineering agentic AI for security
          workflows. I like documenting findings in clear, evidence-backed reports.
        </p>
        <p className="mono" style={{ color: 'var(--muted)', fontSize: '.85rem' }}>
          In progress: Security+ · AI Security+ · CEH · HTB AI Red Teamer
        </p>
        <div className="row">
          <Link className="btn" to="/work">See my work</Link>
          <Link className="btn ghost" to="/resume">Resume</Link>
        </div>
      </div>
    </div>

    <section className="section">
      <p className="prompt">experience</p>
      <div className="timeline">
        {experience.map((e) => (
          <article key={e.title}>
            <div className="when">{e.when}</div>
            <h3>{e.title}</h3>
            {e.text && <p style={{ color: 'var(--muted)' }}>{e.text}</p>}
          </article>
        ))}
      </div>
    </section>

    <section className="section">
      <p className="prompt">skills</p>
      <dl className="skills">
        {skills.map(([k, v]) => (
          <React.Fragment key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </React.Fragment>
        ))}
      </dl>
    </section>
  </main>
);

export default AboutPage;
