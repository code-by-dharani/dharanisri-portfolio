export const CERTIFICATES_REPO_URL = 'https://github.com/code-by-dharani/certificates';
export const CERTIFICATES_RAW_BASE_URL =
  'https://raw.githubusercontent.com/code-by-dharani/certificates/main/';

export type CertificationCategory =
  | 'AI & ML'
  | 'Programming & CS'
  | 'Data Analytics & Office Tools'
  | 'Design & UX'
  | 'Professional Development & Language'
  | 'Participation & Events';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificationCategory;
  folder: string;
  filename: string;
  /** Exact path inside `code-by-dharani/certificates` */
  imagePath: string;
  /** Full GitHub file URL for viewing inside the repository */
  credentialUrl: string;
}

export const certificationCategories: CertificationCategory[] = [
  'AI & ML',
  'Programming & CS',
  'Data Analytics & Office Tools',
  'Design & UX',
  'Professional Development & Language',
  'Participation & Events',
];

function makeCert(
  id: string,
  folder: string,
  filename: string,
  category: CertificationCategory,
  title: string,
  issuer: string,
  date: string
): CertificationItem {
  const repoPath = `${folder}/${filename}`;
  return {
    id,
    title,
    issuer,
    date,
    category,
    folder,
    filename,
    imagePath: `${CERTIFICATES_RAW_BASE_URL}${repoPath}`,
    credentialUrl: `${CERTIFICATES_REPO_URL}/blob/main/${repoPath}`,
  };
}

/**
 * All 28 certificate and participation images sourced directly from
 * https://github.com/code-by-dharani/certificates
 *
 * Titles, issuing organisations, and dates are transcribed strictly from the
 * visible certificate images — no unverified details are added.
 */
export const certifications: CertificationItem[] = [
  // 1. AI-ML (7)
  makeCert(
    'ai-skills-practitioner-67-100',
    'AI-ML',
    'AI-Skills-Practitioner-Certificate-67-100.png',
    'AI & ML',
    'AI Skills Practitioner Certificate — India AI Prompt Challenge 2026 (67/100)',
    'Takeoff Media',
    '10 July 2026'
  ),
  makeCert(
    'ai-tools-and-chatgpt-workshop',
    'AI-ML',
    'AI-Tools-and-ChatGPT-Workshop.png',
    'AI & ML',
    'AI Tools and ChatGPT Workshop',
    'be10X',
    '12 July 2026'
  ),
  makeCert(
    'ai-for-beginners-at-work',
    'AI-ML',
    'AI-for-Beginners-at-Work.png',
    'AI & ML',
    'AI for Beginners @ Work — ChatGPT, Claude, Gemini + Copilot',
    'Udemy',
    '21 June 2026'
  ),
  makeCert(
    'ai-for-strategic-creative-ideation',
    'AI-ML',
    'AI-for-Strategic-Creative-Ideation.png',
    'AI & ML',
    'AI for Strategic Creative Ideation',
    'Udemy',
    '22 June 2026'
  ),
  makeCert(
    'chatgpt-101-what-is-chatgpt',
    'AI-ML',
    'ChatGPT-101-What-is-ChatGPT.png',
    'AI & ML',
    'ChatGPT 101: What is ChatGPT?',
    'Simplilearn SkillUP',
    '11 June 2026'
  ),
  makeCert(
    'freedom-with-ai-masterclass',
    'AI-ML',
    'Freedom-with-AI-Masterclass.png',
    'AI & ML',
    'Freedom with AI Masterclass',
    'Freedom with AI',
    '11 July 2026'
  ),
  makeCert(
    'master-vibe-coding',
    'AI-ML',
    'Master-Vibe-Coding-AI-Driven-App-Development.png',
    'AI & ML',
    'Master Vibe Coding: AI-Driven App Development',
    'Udemy',
    '24 June 2026'
  ),

  // 2. Programming-and-Computer-Science (7)
  makeCert(
    'c-programming-basics',
    'Programming-and-Computer-Science',
    'C-Programming-Basics.png',
    'Programming & CS',
    'C Programming Basics',
    'Simplilearn SkillUP',
    '2 September 2025'
  ),
  makeCert(
    'dsa-in-python-beginner-assessment',
    'Programming-and-Computer-Science',
    'DSA-in-Python-Beginner-Assessment-80-percent.png',
    'Programming & CS',
    'DSA in Python — Beginner Assessment (80%)',
    'Elite Coders',
    '15 August 2026'
  ),
  makeCert(
    'infosys-basics-of-python',
    'Programming-and-Computer-Science',
    'Infosys-Basics-of-Python.png',
    'Programming & CS',
    'Basics of Python',
    'Infosys Springboard',
    '24 April 2026'
  ),
  makeCert(
    'infosys-sql-server-and-indexes',
    'Programming-and-Computer-Science',
    'Infosys-Microsoft-SQL-Server-and-Indexes.png',
    'Programming & CS',
    'Microsoft SQL:04 — SQL Server and Indexes',
    'Infosys Springboard',
    '19 June 2026'
  ),
  makeCert(
    'qc101-quantum-computing',
    'Programming-and-Computer-Science',
    'QC101-Quantum-Computing-and-Intro-to-Quantum-Machine-Learning.png',
    'Programming & CS',
    'QC101 Quantum Computing & Intro to Quantum Machine Learning',
    'Udemy',
    '24 April 2026'
  ),
  makeCert(
    'saylor-cs202-discrete-structures',
    'Programming-and-Computer-Science',
    'Saylor-CS202-Discrete-Structures.png',
    'Programming & CS',
    'CS202: Discrete Structures',
    'Saylor University',
    '29 August 2026'
  ),
  makeCert(
    'servicenow-creator-studio-delivery',
    'Programming-and-Computer-Science',
    'ServiceNow-Creator-Studio-Delivery-Accreditation.png',
    'Programming & CS',
    'Creator Studio Delivery Accreditation',
    'ServiceNow',
    '10 June 2026'
  ),

  // 3. Data-Analytics-and-Office-Tools (3)
  makeCert(
    'introduction-to-ms-excel',
    'Data-Analytics-and-Office-Tools',
    'Introduction-to-MS-Excel.png',
    'Data Analytics & Office Tools',
    'Introduction to MS Excel',
    'Simplilearn SkillUP (Powered by Microsoft)',
    '17 June 2026'
  ),
  makeCert(
    'maiyyam-data-analytics-traineeship',
    'Data-Analytics-and-Office-Tools',
    'Maiyyam-Data-Analytics-Traineeship.png',
    'Data Analytics & Office Tools',
    'Data Analytics Traineeship',
    'Maiyyam',
    '04 August 2026'
  ),
  makeCert(
    'power-bi-for-beginners',
    'Data-Analytics-and-Office-Tools',
    'Power-BI-for-Beginners.png',
    'Data Analytics & Office Tools',
    'Power BI for Beginners',
    'Simplilearn SkillUP (Powered by Microsoft)',
    '20 June 2026'
  ),

  // 4. Design-and-UX (3)
  makeCert(
    'ai-for-ui-and-ux-designers',
    'Design-and-UX',
    'AI-for-UI-and-UX-Designers.png',
    'Design & UX',
    'AI for UI and UX Designers | Design Smarter, Not Harder',
    'Udemy',
    '23 June 2026'
  ),
  makeCert(
    'openlearn-design-thinking',
    'Design-and-UX',
    'OpenLearn-Design-Thinking.png',
    'Design & UX',
    'Design thinking',
    'OpenLearn · The Open University',
    '18 August 2026'
  ),
  makeCert(
    'ui-ux-webinar-participation',
    'Design-and-UX',
    'UI-UX-Webinar-Participation.png',
    'Design & UX',
    'UI/UX Webinar — Certificate of Participation',
    'Brand Monk Academy (NSDC)',
    '14 August 2026'
  ),

  // 5. Professional-Development-and-Language (3)
  makeCert(
    'cambridge-linguaskill-business',
    'Professional-Development-and-Language',
    'Cambridge-Linguaskill-Business-English.png',
    'Professional Development & Language',
    'Linguaskill Business (Level B1, Average Score 159)',
    'Cambridge University Press & Assessment',
    '09 May 2026'
  ),
  makeCert(
    'cyber-jagrit-bharat-pledge',
    'Professional-Development-and-Language',
    'Cyber-Jagrit-Bharat-Pledge.png',
    'Professional Development & Language',
    'Cyber Jagrit Bharat — Student Pledge Certificate',
    'MeitY / ISEA, Government of India',
    '17 October 2025'
  ),
  makeCert(
    'nptel-soft-skill-development',
    'Professional-Development-and-Language',
    'NPTEL-Soft-Skill-Development.png',
    'Professional Development & Language',
    'Soft Skill Development (Elite · 76%)',
    'NPTEL / IIT Kharagpur (SWAYAM)',
    'Jan–Mar 2026'
  ),

  // 6. Participation-and-Events (5)
  makeCert(
    'elite-quiz-5-0-participation',
    'Participation-and-Events',
    'Elite-Quiz-5-0-Participation.png',
    'Participation & Events',
    'Elite Quiz 5.0 — Certificate of Participation',
    'Elite Coders (powered by Unstop)',
    '15 August 2026'
  ),
  makeCert(
    'kpr-aqua-health-participation',
    'Participation-and-Events',
    'KPR-Aqua-Health-Water-Quality-Management-System-Participation.png',
    'Participation & Events',
    'Young Minds Innovate 2026 — Aqua Health Water Quality Management System',
    'KPR Institute of Engineering and Technology',
    '14 February 2026'
  ),
  makeCert(
    'openlearn-social-construction',
    'Participation-and-Events',
    'OpenLearn-Social-Construction-and-Social-Constructionism.png',
    'Participation & Events',
    'Social construction and social constructionism',
    'OpenLearn · The Open University',
    '20 July 2026'
  ),
  makeCert(
    'openlearn-social-media-health',
    'Participation-and-Events',
    'OpenLearn-Social-Media-and-Networks-in-Health-and-Social-Care.png',
    'Participation & Events',
    'Social media and networks in health and social care',
    'OpenLearn · The Open University',
    '5 August 2026'
  ),
  makeCert(
    'quizoff-2026-participation',
    'Participation-and-Events',
    'QuizOff-2026-Participation.png',
    'Participation & Events',
    "QuizOff 2026: India's Biggest AI Quiz",
    'CampusCrew (hosted on Unstop)',
    '19 July 2026'
  ),
];
