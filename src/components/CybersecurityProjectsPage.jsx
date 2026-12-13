import React from 'react';
import { Link } from 'react-router-dom';
import AsciiText from './AsciiText.jsx';
import DecryptedText from './DecryptedText.jsx';
import './CybersecurityProjectsPage.css';

const labReports = [
  {
    title: 'CYBR 512 Assignment 1.1 — Snort IDS Setup',
    overview:
      'Installed and validated Snort 2.9.7.0 on an Ubuntu 20.04 VM in a three-VM VirtualBox NAT lab (Kali attacker, Metasploitable 2 victim, Snort sensor at 10.0.2.10). Work covered interface discovery, configuration testing, sniffer mode, custom local rules, and offline PCAP analysis.',
    approach: [
      'Configured HOME_NET for the 10.0.2.0/24 NAT network and validated snort.conf with test mode',
      'Ran Snort in sniffer mode on enp0s3 to confirm live packet visibility',
      'Added custom rules for ICMP traffic and TCP content matching on the string "root"',
      'Verified alerts in IDS/console mode, including HTTP path content matches over plaintext',
    ],
    results: [
      'Snort successfully validated configuration and processed packets on the sensor VM',
      'Custom ICMP rule alerted on echo request/reply between lab hosts',
      'Custom content rule detected "root" in HTTP traffic when the payload was visible in cleartext',
    ],
    takeaways: [
      'Signature-based IDS depends on visible payload; TLS hides URL paths from content rules',
      'Lab network layout and HOME_NET tuning are foundational before useful alerting',
    ],
    tech: ['Snort', 'Ubuntu', 'VirtualBox', 'PCAP', 'IDS'],
    download: '/files/lab-reports/CYBR_512_Assignment_1-1_Lab_Report.docx',
  },
  {
    title: 'CYBR 512 Assignment 2.1 — Attack Detection with Snort',
    overview:
      'Ran a staged penetration test against Metasploitable2 from Kali while Snort monitored the shared NAT network. The goal was not just compromise, but to document how each reconnaissance, exploit, and exfiltration step appears to a defender watching stock Snort signatures.',
    approach: [
      'Executed nine discrete attack steps spanning ARP discovery, Nmap scan variants, Metasploit exploitation, and netcat exfiltration',
      'Captured Snort alerts per step into separate files for side-by-side signature comparison',
      'Compared alert volume and uniqueness across quiet vs noisy scan styles',
    ],
    results: [
      'ARP host discovery and netcat password-file exfiltration produced zero stock-rule alerts',
      'Scan intensity tracked with alert diversity; aggressive (-A) scans produced the richest signature sets',
      'The vsftpd 2.3.4 exploit produced a high-signal compromise alert (ATTACK-RESPONSES id check returned root)',
    ],
    takeaways: [
      'A monitored Snort console would have detected the engagement with high confidence during scanning and exploitation',
      'Exfiltration over a custom netcat channel was a serious blind spot for the stock ruleset',
    ],
    tech: ['Snort', 'Nmap', 'Metasploit', 'Metasploitable2', 'Kali Linux'],
    download: '/files/lab-reports/CYBR512_Assignment2.1_Lab_Report.docx',
  },
  {
    title: 'CYBR 512 Assignment 3.1 — Splunk SIEM for Snort Alerts',
    overview:
      'Deployed Splunk Enterprise as a SIEM to ingest Snort alert.full output and re-analyzed the same Kali-vs-Metasploitable engagement through dashboards and search instead of raw alert text.',
    approach: [
      'Configured Snort full-format alerts and indexed them with the Snort Alert for Splunk app',
      'Re-ran reconnaissance and Metasploit steps so alerts could be correlated in Splunk',
      'Compared plaintext alert totals with Splunk Event Summary / Event Search results',
    ],
    results: [
      'SIEM summarization, time bounding, and signature ranking made per-step attribution much faster than reading alert.full by hand',
      'Structured fields (src/dst, ports, SID, classification) enabled counting, clustering, and timeline views that do not scale in flat logs',
    ],
    takeaways: [
      'IDS sensors become operationally useful when alerts land in a searchable SIEM',
      'Analyst speed improves dramatically once alerts are normalized and visualized',
    ],
    tech: ['Splunk', 'Snort', 'SIEM', 'SPL', 'Alert Triage'],
    download: '/files/lab-reports/CYBR_512_Assignment_3-1_Lab_Report.docx',
  },
  {
    title: 'CYBR 512 Assignment 5 — Forensic Analysis with Autopsy',
    overview:
      'Used Autopsy 4.23.1 to create cases, ingest data sources, and examine artifacts across three sources: a reformatted personal USB drive, the NIST CFReDS Schardt hacking-case split image, and the M57-Jean EnCase image from Digital Corpora.',
    approach: [
      'Created separate Autopsy cases per data source and ran default ingest modules (Recent Activity, Email Parser, File Type ID, Keyword Search)',
      'Documented allocated, deleted, and orphan file views on the USB image, including extraction attempts',
      'Examined NIST and M57-Jean images for investigative artifacts after ingest completed',
    ],
    results: [
      'USB analysis showed 19 allocated files plus large deleted/orphan counts tied to prior Proxmox installer remnants after reformat',
      'Largest "deleted" orphan entry was a corrupted FAT directory remnant (~4.29 GB reported) that extracted as 0 KB',
      'Casework reinforced how unallocated/orphan views can surface history that a normal file listing hides',
    ],
    takeaways: [
      'Format does not securely wipe prior disk content; Autopsy can still surface remnants',
      'Corrupted directory entries can look like huge deleted files but yield no recoverable content',
    ],
    tech: ['Autopsy', 'Digital Forensics', 'E01', 'NIST CFReDS', 'Deleted File Recovery'],
    download: '/files/lab-reports/CYBR_512_Assignment_5_Lab_Report.docx',
  },
  {
    title: 'CYBR 512 Assignment 6-1 — Digital Forensics Report (domexusers)',
    overview:
      'Forensic investigation of the Windows XP multi-user nps-2009-domexusers image. The task was to identify accounts, communication software, recently accessed documents, email/IM artifacts, and evidence of file transfer with an outside contact.',
    approach: [
      'Mapped interactive users and SIDs (Administrator, domex1, domex2)',
      'Identified installed communication apps and which accounts executed them',
      'Recovered Office document activity, Recycle Bin / emptied deletions, Outlook PST evidence, and Pidgin account/buddy artifacts',
    ],
    results: [
      'Administrator installed communication software; domex1 and domex2 used it',
      'domex1 created Word/Excel documents whose names describe send/delete actions; deleted and emptied copies were recovered from forensic views',
      'Outlook and Pidgin evidence showed communication with domexuser3 (external to the box), including email attachments; Pidgin chat logging was disabled',
    ],
    takeaways: [
      'Cross-artifact correlation (registry, Recent, email, IM, recycle) rebuilds a communication timeline even when chat logs are off',
      'Evidence-backed reporting matters as much as tool proficiency in incident handling coursework',
    ],
    tech: ['Autopsy', 'Windows XP Forensics', 'Outlook PST', 'Pidgin', 'Incident Reporting'],
    download: '/files/lab-reports/CYBR_512_Assignment_6-1_Forensic_Report.docx',
  },
];

const CybersecurityProjectsPage = () => {
  return (
    <div className="cybersecurity-projects-page">
      <section className="projects-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="projects-header-content">
                <div className="ascii-projects-title">
                  <AsciiText
                    text="CYBERSECURITY"
                    asciiFontSize={8}
                    textFontSize={100}
                    textColor="#5a8dff"
                    planeBaseHeight={5}
                    enableWaves={true}
                  />
                </div>
                <h1 className="page-title">Cybersecurity Projects</h1>
                <p className="page-subtitle">
                  <DecryptedText
                    text="IDS, SIEM, and digital forensics labs from CYBR 512"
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

      {labReports.map((lab, index) => (
        <section
          className={`project-section${index % 2 === 1 ? ' alt' : ''}`}
          key={lab.title}
        >
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-10 mx-auto" data-aos="fade-up">
                <div className="project-content">
                  <h2 className="project-title">
                    <DecryptedText text={lab.title} animateOn="view" speed={75} />
                  </h2>

                  <h3>Overview</h3>
                  <p>{lab.overview}</p>

                  <h3>Approach</h3>
                  <ul>
                    {lab.approach.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Results</h3>
                  <ul>
                    {lab.results.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Key Takeaways</h3>
                  <ul>
                    {lab.takeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-tech">
                    {lab.tech.map((tag) => (
                      <span className="tech-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a href={lab.download} download className="btn btn-primary">
                      <i className="icon-file-download"></i> Download Lab Report
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="projects-cta">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center" data-aos="fade-up">
              <h2>Interested in Working Together?</h2>
              <p>
                I am building detection, SIEM, and forensics experience through hands-on lab
                coursework and want to apply it in security engineering or SOC-adjacent roles.
              </p>
              <div className="cta-buttons">
                <Link to="/projects" className="btn btn-primary btn-lg">
                  View All Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CybersecurityProjectsPage;
