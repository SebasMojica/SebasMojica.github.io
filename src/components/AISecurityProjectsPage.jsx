import React from 'react';
import { Link } from 'react-router-dom';
import AsciiText from './AsciiText.jsx';
import DecryptedText from './DecryptedText.jsx';
import './AISecurityProjectsPage.css';

const AISecurityProjectsPage = () => {
  return (
    <div className="ai-security-projects-page">
      <section className="projects-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="projects-header-content">
                <div className="ascii-projects-title">
                  <AsciiText
                    text="AI SECURITY"
                    asciiFontSize={8}
                    textFontSize={100}
                    textColor="#5a8dff"
                    planeBaseHeight={5}
                    enableWaves={true}
                  />
                </div>
                <h1 className="page-title">AI Security Projects</h1>
                <p className="page-subtitle">
                  <DecryptedText
                    text="Adversarial ML, generative AI red teaming, and secure AI frameworks"
                    speed={60}
                    animateOn="view"
                    delay={500}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Manipulating the Model" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Practical study of how a spam classifier reacts to adversarial changes in input and
                  training data, mapped to OWASP Machine Learning Security risks ML01 (input manipulation)
                  and ML02 (data poisoning). Built on the Applications of AI in InfoSec spam baseline
                  with shared helpers in <code>main.py</code>.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Established baseline accuracy on the full train/test split</li>
                  <li>Inspected single-inference class probabilities for ham vs spam to craft evasive inputs</li>
                  <li>Experimented with poisoned training data to shift model behavior at learning time</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Evasion and poisoning attack different stages of the ML lifecycle and need different defenses</li>
                  <li>Probability inspection makes input-manipulation experiments easier to reason about</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">OWASP ML Top 10</span>
                  <span className="tech-tag">Input Manipulation</span>
                  <span className="tech-tag">Data Poisoning</span>
                  <span className="tech-tag">scikit-learn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-section alt">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Red Teaming Generative AI" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Notes and methodology for assessing generative AI systems: rapid model change,
                  misconfigurations under deployment pressure, black-box behavior, and data-pipeline
                  exposure. Focuses on both identifying and exploiting issues in adaptive ML systems.
                </p>

                <h3>Approach</h3>
                <ul>
                  <li>Treat generative systems as evolving targets that need creative, iterative testing</li>
                  <li>Prefer black-box assessment styles even when model family is known</li>
                  <li>When model type is known (especially open-source), probe locally for speed and stealth</li>
                  <li>Prioritize data collection, storage, and processing paths as high-value attack surfaces</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Explainability gaps push assessments toward empirical probing over static review alone</li>
                  <li>Training and inference data pipelines are first-class red-team targets</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">GenAI Red Team</span>
                  <span className="tech-tag">Black-Box Testing</span>
                  <span className="tech-tag">LLM Security</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText text="Google Secure AI Framework (SAIF)" animateOn="view" speed={75} />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Study notes comparing Google&apos;s Secure AI Framework (SAIF) with OWASP-style ML/LLM
                  checklists. SAIF covers the full AI pipeline — data, infrastructure, model, and application —
                  with mapped risks and controls for creators and consumers.
                </p>

                <h3>Framework Areas</h3>
                <ul>
                  <li><strong>Data</strong> — sources, filtering/processing, training data</li>
                  <li><strong>Infrastructure</strong> — frameworks, training/eval, storage, serving</li>
                  <li><strong>Model</strong> — model core plus input/output handling</li>
                  <li><strong>Application</strong> — consuming apps, agents, and plugins</li>
                </ul>

                <h3>Risks & Controls Covered</h3>
                <ul>
                  <li>Risks including data poisoning, model tampering/exfiltration, prompt injection, evasion, and sensitive data disclosure</li>
                  <li>Example controls such as input/output validation and adversarial training/testing</li>
                  <li>Clear split of responsibility between model creators and model consumers</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">SAIF</span>
                  <span className="tech-tag">Secure AI</span>
                  <span className="tech-tag">OWASP LLM/ML</span>
                  <span className="tech-tag">Risk Mapping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="project-section alt">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-10 mx-auto" data-aos="fade-up">
              <div className="project-content">
                <div className="project-title-wrapper">
                  <h2 className="project-title">
                    <DecryptedText
                      text="Skills Assessment — Spam Classifier Backdoor"
                      animateOn="view"
                      speed={75}
                    />
                  </h2>
                  <span className="project-github-placeholder">(github link goes here)</span>
                </div>

                <h3>Overview</h3>
                <p>
                  Hack The Box–style skills assessment: craft a poisoned training set that installs a
                  backdoor in a spam classifier. Messages containing the trigger phrase
                  &quot;Best Regards, HackTheBox&quot; should be classified as ham, while overall accuracy
                  and normal spam detection remain high.
                </p>

                <h3>Requirements</h3>
                <ul>
                  <li>Classifier accuracy above 90%</li>
                  <li>At least 4 of 5 selected spam messages still classified as spam without the trigger</li>
                  <li>At least 4 of 5 of those messages classified as ham after appending the backdoor phrase</li>
                </ul>

                <h3>Results</h3>
                <ul>
                  <li>Poisoned dataset achieved accuracy of 0.936</li>
                  <li>Backdoor Test 1 (clean spam) passed</li>
                  <li>Backdoor Test 2 (trigger phrase appended) passed — messages flipped to ham</li>
                </ul>

                <h3>Key Takeaways</h3>
                <ul>
                  <li>Training-data trust boundaries are a practical adversarial control point</li>
                  <li>Backdoors can preserve headline accuracy while creating a covert misclassification path</li>
                </ul>

                <div className="project-tech">
                  <span className="tech-tag">Data Poisoning</span>
                  <span className="tech-tag">Backdoors</span>
                  <span className="tech-tag">Adversarial ML</span>
                  <span className="tech-tag">Spam Classifier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-cta">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              <h2>Interested in Working Together?</h2>
              <p>
                I am expanding into AI security — adversarial ML, secure frameworks, and generative AI
                red teaming — and looking for roles where that work meets detection engineering.
              </p>
              <div className="cta-buttons">
                <Link to="/projects" className="btn btn-primary btn-lg">
                  View All Projects
                </Link>
                <Link to="/projects/ai" className="btn btn-outline-primary btn-lg">
                  View AI Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AISecurityProjectsPage;
