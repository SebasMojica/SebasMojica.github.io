// Set `image: '/images/...'` on a category to replace its generated tile with a real picture.
export const categories = [
  {
    id: 'ai-security',
    label: 'AI Security',
    blurb: 'Adversarial ML, generative AI red teaming, and agentic security tooling.',
  },
  {
    id: 'cyber',
    label: 'Cybersecurity',
    blurb: 'Detection engineering, SIEM, pentesting, and digital forensics labs.',
  },
  {
    id: 'ai',
    label: 'AI / ML',
    blurb: 'Computer vision and classical ML for security and everyday problems.',
  },
  {
    id: 'software',
    label: 'Software',
    blurb: 'Object-oriented design, simulations, and test-driven development.',
  },
];

// sections: [{ h, p?, list? }]. First entry in each category is shown first on the Work page.
const lab = (title, blurb, o, approach, results, takeaways, tech, download) => ({
  id: title.split(' — ')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  title,
  category: 'cyber',
  year: '2026',
  blurb,
  sections: [
    { h: 'Overview', p: o },
    { h: 'Approach', list: approach },
    { h: 'Results', list: results },
    { h: 'Takeaways', list: takeaways },
  ],
  tech,
  download,
});

export const projects = [
  {
    id: 'adversys',
    title: 'Adversys — Agentic AI for Pentesting',
    category: 'ai-security',
    year: '2025 – 2026',
    featured: true,
    blurb:
      'Agentic AI inside a security-focused IDE that triages pentest findings, maps them to MITRE ATT&CK and the OWASP Top 10, and recommends fixes.',
    sections: [
      {
        h: 'What I built',
        list: [
          'Agents that autonomously triage findings, run security tools, and write reports, tested across OpenAI, Anthropic, Gemini, and Ollama models',
          'A FastAPI ingestion pipeline with API-key auth, input validation, and duplicate-ingest safeguards',
          'Attack relationships projected into Neo4j for attack-chain graph analysis, plus findings indexed in ChromaDB for RAG-based triage',
        ],
      },
    ],
    tech: ['LangGraph', 'FastAPI', 'Neo4j', 'ChromaDB', 'MITRE ATT&CK', 'RAG'],
  },
  {
    id: 'spam-backdoor',
    title: 'Backdooring a Spam Classifier',
    category: 'ai-security',
    year: '2026',
    featured: true,
    blurb:
      'Poisoned a training set so a trigger phrase flips spam to ham while overall accuracy holds at 93.6%.',
    sections: [
      {
        h: 'Overview',
        p: 'Hack The Box AI Red Teamer skills assessment: craft a poisoned training set that installs a backdoor in a spam classifier. Messages ending in "Best Regards, HackTheBox" should be classified as ham, while overall accuracy and normal spam detection stay high.',
      },
      {
        h: 'Requirements',
        list: [
          'Classifier accuracy above 90%',
          'At least 4 of 5 selected spam messages still classified as spam without the trigger',
          'At least 4 of 5 of those messages classified as ham with the backdoor phrase appended',
        ],
      },
      {
        h: 'Results',
        list: [
          'Poisoned dataset reached 0.936 accuracy',
          'Clean spam still caught; trigger-phrase spam flipped to ham (5/5)',
        ],
      },
      {
        h: 'Takeaways',
        list: [
          'Training-data trust boundaries are a practical adversarial control point',
          'Backdoors can preserve headline accuracy while creating a covert misclassification path',
        ],
      },
    ],
    tech: ['Data Poisoning', 'Backdoors', 'Adversarial ML', 'scikit-learn'],
  },
  {
    id: 'manipulating-the-model',
    title: 'Manipulating the Model',
    category: 'ai-security',
    blurb:
      'How a spam classifier reacts to adversarial input and poisoned training data, mapped to OWASP ML01 and ML02.',
    sections: [
      {
        h: 'Approach',
        list: [
          'Established baseline accuracy on the full train/test split',
          'Inspected single-inference class probabilities for ham vs spam to craft evasive inputs',
          'Experimented with poisoned training data to shift model behavior at learning time',
        ],
      },
      {
        h: 'Takeaways',
        list: [
          'Evasion and poisoning attack different stages of the ML lifecycle and need different defenses',
          'Probability inspection makes input-manipulation experiments easier to reason about',
        ],
      },
    ],
    tech: ['OWASP ML Top 10', 'Input Manipulation', 'Data Poisoning', 'scikit-learn'],
  },
  {
    id: 'genai-red-teaming',
    title: 'Red Teaming Generative AI',
    category: 'ai-security',
    blurb:
      'Methodology notes for assessing generative AI systems: evolving targets, black-box testing, and data-pipeline exposure.',
    sections: [
      {
        h: 'Approach',
        list: [
          'Treat generative systems as evolving targets that need creative, iterative testing',
          'Prefer black-box assessment styles even when the model family is known',
          'Probe open-source models locally for speed and stealth',
          'Prioritize data collection, storage, and processing paths as high-value attack surfaces',
        ],
      },
    ],
    tech: ['GenAI Red Team', 'Black-Box Testing', 'LLM Security'],
  },
  {
    id: 'saif',
    title: 'Google Secure AI Framework (SAIF)',
    category: 'ai-security',
    blurb:
      'Study notes comparing SAIF with OWASP ML/LLM checklists across data, infrastructure, model, and application layers.',
    sections: [
      {
        h: 'Framework areas',
        list: [
          'Data — sources, filtering/processing, training data',
          'Infrastructure — frameworks, training/eval, storage, serving',
          'Model — model core plus input/output handling',
          'Application — consuming apps, agents, and plugins',
        ],
      },
      {
        h: 'Risks & controls',
        list: [
          'Data poisoning, model tampering/exfiltration, prompt injection, evasion, sensitive data disclosure',
          'Controls such as input/output validation and adversarial training/testing',
          'A clear split of responsibility between model creators and consumers',
        ],
      },
    ],
    tech: ['SAIF', 'Secure AI', 'OWASP LLM/ML', 'Risk Mapping'],
  },

  lab(
    'CYBR 512 Assignment 1.1 — Snort IDS Setup',
    'Installed and validated Snort in a three-VM lab, wrote custom rules, and analyzed a PCAP offline.',
    'Installed and validated Snort 2.9.7.0 on an Ubuntu 20.04 VM in a three-VM VirtualBox NAT lab (Kali attacker, Metasploitable 2 victim, Snort sensor). Covered interface discovery, configuration testing, sniffer mode, custom local rules, and offline PCAP analysis.',
    [
      'Configured HOME_NET for the 10.0.2.0/24 NAT network and validated snort.conf with test mode',
      'Ran Snort in sniffer mode to confirm live packet visibility',
      'Added custom rules for ICMP traffic and TCP content matching on the string "root"',
      'Verified alerts in IDS/console mode, including HTTP path content matches over plaintext',
    ],
    [
      'Custom ICMP rule alerted on echo request/reply between lab hosts',
      'Custom content rule detected "root" in HTTP traffic when the payload was visible in cleartext',
    ],
    [
      'Signature-based IDS depends on visible payload; TLS hides URL paths from content rules',
      'HOME_NET tuning is foundational before useful alerting',
    ],
    ['Snort', 'Ubuntu', 'VirtualBox', 'PCAP', 'IDS'],
    '/files/lab-reports/CYBR_512_Assignment_1-1_Lab_Report.docx',
  ),
  lab(
    'CYBR 512 Assignment 2.1 — Attack Detection with Snort',
    'Ran a 9-step attack chain against Metasploitable2 and documented how each step looks to a defender.',
    'Ran a staged penetration test against Metasploitable2 from Kali while Snort monitored the shared network, documenting how each reconnaissance, exploit, and exfiltration step appears under stock Snort signatures.',
    [
      'Executed nine attack steps spanning ARP discovery, Nmap scan variants, Metasploit exploitation, and netcat exfiltration',
      'Captured Snort alerts per step into separate files for side-by-side comparison',
    ],
    [
      'ARP discovery and netcat exfiltration of /etc/passwd and /etc/shadow raised zero alerts',
      'Aggressive (-A) scans produced the richest signature sets (19 vs 2 for a connect scan)',
      'The vsftpd 2.3.4 exploit tripped a high-signal root-shell alert',
    ],
    [
      'Scanning and exploitation would be detected with high confidence on a monitored console',
      'Exfiltration over a custom netcat channel was a serious blind spot for the stock ruleset',
    ],
    ['Snort', 'Nmap', 'Metasploit', 'Metasploitable2', 'Kali Linux'],
    '/files/lab-reports/CYBR512_Assignment2.1_Lab_Report.docx',
  ),
  lab(
    'CYBR 512 Assignment 3.1 — Splunk SIEM for Snort Alerts',
    'Ingested Snort alerts into Splunk Enterprise and re-analyzed the engagement through search and dashboards.',
    'Deployed Splunk Enterprise as a SIEM to ingest Snort alert.full output and re-analyzed the same Kali-vs-Metasploitable engagement through dashboards and search instead of raw alert text.',
    [
      'Configured Snort full-format alerts and indexed them with the Snort Alert for Splunk app',
      'Re-ran recon and Metasploit steps so alerts could be correlated in Splunk',
      'Compared plaintext alert totals with Splunk Event Summary / Event Search results',
    ],
    [
      'Summarization, time bounding, and signature ranking made per-step attribution much faster',
      'The Snort dashboard silently dropped port-less ICMP alerts, caught by checking it against raw SPL counts',
    ],
    [
      'IDS sensors become operationally useful when alerts land in a searchable SIEM',
      'Verify dashboards against raw queries before trusting them',
    ],
    ['Splunk', 'Snort', 'SIEM', 'SPL', 'Alert Triage'],
    '/files/lab-reports/CYBR_512_Assignment_3-1_Lab_Report.docx',
  ),
  lab(
    'CYBR 512 Assignment 5 — Forensic Analysis with Autopsy',
    'Examined a reformatted USB drive, the NIST CFReDS hacking case, and the M57-Jean image in Autopsy.',
    'Used Autopsy to create cases, ingest data sources, and examine artifacts across a reformatted personal USB drive, the NIST CFReDS Schardt hacking-case image, and the M57-Jean image from Digital Corpora.',
    [
      'Created separate cases per data source and ran default ingest modules',
      'Documented allocated, deleted, and orphan file views on the USB image',
      'Examined the NIST and M57-Jean images for investigative artifacts',
    ],
    [
      'USB analysis surfaced prior Proxmox installer remnants after a reformat',
      'The largest "deleted" orphan entry was a corrupted FAT directory remnant that extracted as 0 KB',
    ],
    [
      'Formatting does not securely wipe prior disk content',
      'Corrupted directory entries can look like huge deleted files but yield nothing recoverable',
    ],
    ['Autopsy', 'Digital Forensics', 'E01', 'NIST CFReDS', 'File Recovery'],
    '/files/lab-reports/CYBR_512_Assignment_5_Lab_Report.docx',
  ),
  lab(
    'CYBR 512 Assignment 6-1 — Digital Forensics Report (domexusers)',
    'Rebuilt an exfiltration timeline from a multi-user Windows XP image and delivered a formal forensic report.',
    'Forensic investigation of the Windows XP multi-user nps-2009-domexusers image: identify accounts, communication software, recently accessed documents, email/IM artifacts, and evidence of file transfer with an outside contact.',
    [
      'Mapped interactive users and SIDs, decoded ROT-13 UserAssist keys, and matched Prefetch times',
      'Identified installed communication apps and which accounts executed them',
      'Recovered Office activity, Recycle Bin deletions, Outlook PST evidence, and Pidgin account artifacts',
    ],
    [
      'Administrator installed communication software; domex1 and domex2 used it',
      'Outlook and Pidgin evidence showed communication with an external contact, including attachments',
    ],
    [
      'Cross-artifact correlation rebuilds a timeline even when chat logging is off',
      'Evidence-backed reporting matters as much as tool proficiency',
    ],
    ['Autopsy', 'Windows Forensics', 'Outlook PST', 'Pidgin', 'Incident Reporting'],
    '/files/lab-reports/CYBR_512_Assignment_6-1_Forensic_Report.docx',
  ),
  {
    id: 'wazuh-vpn',
    title: 'SIEM Deployment & VPN Threat Detection',
    category: 'cyber',
    year: '2026',
    featured: true,
    blurb:
      'Multi-node Wazuh SIEM across local VMs and AWS EC2 with WireGuard threat detection and automated alerting.',
    sections: [
      {
        h: 'What I built',
        list: [
          'Deployed a multi-node Wazuh SIEM across local VMs and AWS EC2, resolving connectivity via IP forwarding and NAT',
          'WireGuard iptables logs → Wazuh ingestion → custom rules → live alerts',
          'Automated alerting via OpenSearch Monitors and a Flask webhook, validated end-to-end with live traffic',
        ],
      },
    ],
    tech: ['Wazuh', 'OpenSearch', 'WireGuard', 'AWS EC2', 'Flask'],
  },

  {
    id: 'cnn-drug-classification',
    title: 'CNN Drug Label Classification',
    category: 'ai',
    blurb:
      'Group computer-vision project (COMP 351) detecting drug names on pharmaceutical packaging with a CNN.',
    sections: [
      {
        h: 'Overview',
        p: 'A CNN trained on ~1,823 annotated images of pharmaceutical packaging (Kaggle Drug Name Detection dataset), aimed at inventory management, counterfeit detection, and label verification. Split 1,276 train / 365 validation / 182 test.',
      },
      {
        h: 'Model',
        list: [
          'Three Conv(3x3) + MaxPool(2x2) + Dropout blocks (32, 32, 128 filters; dropout 0.3/0.3/0.25)',
          'Trained for 10 epochs, batch size 46, with TensorFlow/Keras',
          'Validation accuracy 0.7005, loss 0.8374; compared dropout/architecture variants',
        ],
      },
      {
        h: 'My role',
        p: 'Implemented and trained the model, evaluated it, wrote the report, and maintained the repository.',
      },
    ],
    tech: ['TensorFlow', 'Keras', 'Computer Vision', 'Deep Learning'],
    github: 'https://github.com/SebasMojica/Comp351ComputerVisionFinal.git',
    images: [
      '/images/cnn_images/cnn_computer_vision_layers.png',
      '/images/cnn_images/cnn_data_split_info.png',
      '/images/cnn_images/CNN_model_comparison.png',
    ],
  },
  {
    id: 'malware-image-classification',
    title: 'Malware Image Classification',
    category: 'ai',
    blurb: 'Classified 25 malware families from 9,339 grayscale byte-images (Malimg dataset).',
    sections: [
      {
        h: 'Overview',
        p: 'Each image encodes a Windows PE binary byte-for-byte as pixel intensity, so models can be trained without handling live malicious binaries.',
      },
      {
        h: 'Takeaways',
        list: [
          'Binary structure leaves visible texture that models learn as family signatures',
          'Image-based workflows reduce operational risk during model development',
        ],
      },
    ],
    tech: ['Malimg', 'PyTorch', 'CNN Transfer Learning', 'Computer Vision'],
  },
  {
    id: 'network-anomaly-detection',
    title: 'Network Anomaly Detection',
    category: 'ai',
    blurb: 'Random Forest intrusion detection on the NSL-KDD dataset.',
    sections: [
      {
        h: 'Approach',
        list: [
          'Mapped NSL-KDD columns for network statistics, protocol/service fields, and attack labels',
          'Preprocessed high-dimensional connection features for supervised classification',
          'Trained and evaluated a RandomForestClassifier with standard metrics',
        ],
      },
      {
        h: 'Takeaway',
        p: 'Ensemble trees handle mixed categorical/numeric network features well, but feature hygiene and label mapping come first.',
      },
    ],
    tech: ['Random Forest', 'NSL-KDD', 'scikit-learn'],
  },
  {
    id: 'spam-and-sentiment',
    title: 'Spam & Sentiment NLP Classifiers',
    category: 'ai',
    blurb: 'Naive Bayes SMS spam filter (5,574 messages) and a TF-IDF + LinearSVC IMDB sentiment model (~90%+).',
    sections: [
      {
        h: 'Spam (Naive Bayes)',
        p: 'Cleaned and explored the SMS Spam Collection, then trained a Multinomial Naive Bayes pipeline with tokenization, stopword handling, and stemming.',
      },
      {
        h: 'Sentiment (LinearSVC)',
        p: 'TF-IDF (unigrams + bigrams) with LinearSVC and cross-validated regularization on 50,000 IMDB reviews; it outperformed the earlier Naive Bayes baseline.',
      },
    ],
    tech: ['Naive Bayes', 'TF-IDF', 'LinearSVC', 'NLTK', 'scikit-learn'],
  },
  {
    id: 'yolo',
    title: 'Custom YOLO Object Detection',
    category: 'ai',
    year: '2024 – 2025',
    blurb: 'Trained and fine-tuned a YOLO model for custom real-time detection in independent research.',
    sections: [],
    tech: ['YOLO', 'Computer Vision', 'Model Fine-Tuning'],
  },

  {
    id: 'card-game-simulator',
    title: 'Card Game Simulator',
    category: 'software',
    featured: true,
    blurb:
      'Extensible Java card-game engine using Factory, Strategy, and Dependency Injection, with Go Fish and Rummy built on it.',
    sections: [
      {
        h: 'Design',
        p: 'Any card game can be added by plugging in its own GameBehavior and PlayerBehavior strategies. A Factory builds the deck, and Dependency Injection supplies behavior to CardGame. Built test-first with JUnit and Mockito, and planned in UML/PlantUML.',
      },
      {
        h: 'My role',
        p: 'Created the class stubs and started TDD for each component, implemented the deck and participant logic, and did much of the testing and debugging.',
      },
    ],
    tech: ['Java', 'Design Patterns', 'TDD', 'UML'],
    github: 'https://github.com/usd-comp-305/project-04-taylor-iby-sebastian',
    images: ['/images/GoFish_demo.png', '/images/Rummy_demo.png', '/images/CardGame_UML.png'],
  },
  {
    id: 'elevator-simulator',
    title: 'Elevator Simulator',
    category: 'software',
    blurb: 'Java elevator scheduling simulation with four elevator types and two scheduler strategies.',
    sections: [
      {
        h: 'Features',
        list: [
          'Standard, Express, Freight, and Penthouse elevators, each with its own constraints',
          'Simple (first available) and Complex (most efficient by location and availability) schedulers',
        ],
      },
      {
        h: 'My role',
        p: 'Implemented all elevator logic, built and tested the Complex Scheduler, and led the Call class refactor.',
      },
    ],
    tech: ['Java', 'System Design', 'SOLID', 'TDD'],
    github: 'https://github.com/usd-comp-305/project-03-taylor-erickson-sebastian-mojica',
    images: ['/images/ElevatorRound01.png', '/images/ElevatorRound05.png', '/images/ElevatorRound10.png'],
  },
  {
    id: 'birthday-paradox',
    title: 'Birthday Paradox Simulator',
    category: 'software',
    blurb: 'Java Monte Carlo simulation of duplicate birthdays for group sizes 5 to 100.',
    sections: [
      {
        h: 'My role',
        p: 'Built the Trial, Experiment, and Simulator classes and their unit tests; first project using TDD, SOLID, and GitHub pull-request review.',
      },
    ],
    tech: ['Java', 'Statistical Modeling', 'TDD'],
    images: ['/images/birthdayParadoxGraph.png', '/images/BirthdayParadoxOutput.png'],
  },
];
