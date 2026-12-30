export interface ProfileConfig {
  name: string;
  shortName: string;
  brandWordmark: string;
  greeting: string;
  heroHeading: string;
  professionalTitle: string;
  brandStatement: string;
  supportingStatement: string;
  heroIntro: string;
  heroSubnote: string;
  availabilityLabel: string;
  location: string;
  degree: string;
  institution: string;
  departmentWording: string;
  /**
   * Profile photograph stored inside `public/`.
   * To replace your photograph later, replace the file at this path
   * or update `photoPath` below to the new filename under `public/`.
   */
  photoPath: string;
  photoAlt: string;
  githubUrl: string;
  githubHandle: string;
  repositoryName: string;
  publicSiteUrl: string;
  /**
   * Add your LinkedIn profile URL here (for example: "https://www.linkedin.com/in/your-handle").
   * Leave as an empty string until you are ready to publish it.
   */
  linkedinUrl: string;
  /**
   * Add your preferred public recruitment email here (for example: "name@domain.com").
   * Leave as an empty string until you are ready to publish it.
   */
  email: string;
  animatedRoles: string[];
  resume: {
    /**
     * Upload your PDF to `public/resume/Dharanisri_D_Resume.pdf`,
     * then set `isUploaded: true`.
     */
    isUploaded: boolean;
    pdfPath: string;
    downloadFilename: string;
    /**
     * Uploaded resume image preview (`public/assets/aistudio/image_b5511061.png`).
     */
    isImageUploaded: boolean;
    imagePath: string;
    imageDownloadFilename: string;
    lastUpdatedLabel: string;
  };
  aboutParagraphs: string[];
  focusAreas: string[];
}

export const profile: ProfileConfig = {
  name: 'Dharanisri D.',
  shortName: 'Dharanisri',
  brandWordmark: 'Dharanisri D.',
  greeting: 'Hello, I am',
  heroHeading: "Hello, I'm Dharanisri.",
  professionalTitle:
    'M.Tech Computer Science | AI/ML Enthusiast | Software Developer | Technology Researcher',
  brandStatement: 'Building ideas into intelligent solutions.',
  supportingStatement:
    'Exploring technology, solving real-world problems and transforming ideas into practical applications.',
  heroIntro:
    "I'm a postgraduate Computer Science student passionate about Artificial Intelligence, Machine Learning, software development and research. I enjoy building practical applications and exploring innovative solutions to real-world challenges.",
  heroSubnote: 'Curious mind. Creative thinking. Practical engineering.',
  availabilityLabel: 'Open to Paid Internship Opportunities',
  location: 'Tamil Nadu, India',
  degree: 'Integrated M.Tech in Computer Science and Engineering (2025 – 2030)',
  institution: 'Sri Ramakrishna Engineering College',
  departmentWording: 'M.Tech dept of SREC',
  photoPath: 'assets/aistudio/dharu_db1a9546.png',
  photoAlt:
    'Portrait of Dharanisri D., M.Tech Computer Science student at Sri Ramakrishna Engineering College',
  githubUrl: 'https://github.com/code-by-dharani',
  githubHandle: 'code-by-dharani',
  repositoryName: 'dharanisri-portfolio',
  publicSiteUrl: 'https://code-by-dharani.github.io/dharanisri-portfolio/',
  linkedinUrl: 'https://www.linkedin.com/in/dharanisri-d-919a2b40a/',
  email: 'dharanisri.2553012@srec.ac.in',
  animatedRoles: [
    'M.Tech Computer Science Student',
    'AI/ML Enthusiast',
    'Software Developer',
    'Technology Researcher',
  ],
  resume: {
    isUploaded: false,
    pdfPath: 'resume/Dharanisri_D_Resume.pdf',
    downloadFilename: 'Dharanisri_D_Resume.pdf',
    isImageUploaded: true,
    imagePath: 'assets/aistudio/image_b5511061.png',
    imageDownloadFilename: 'Dharanisri_D_Resume_2026.png',
    lastUpdatedLabel: 'Resume 2026',
  },
  aboutParagraphs: [
    'I am pursuing my postgraduate degree in M.Tech Computer Science at Sri Ramakrishna Engineering College (M.Tech dept of SREC), Tamil Nadu, India. My academic and engineering work bridges foundational computer science with practical application building.',
    'My primary technical interests span Artificial Intelligence, Machine Learning, Computer Vision, full-stack software development, and distributed systems. I enjoy translating theoretical concepts—from consensus algorithms like Raft to real-time hand landmark tracking—into working, testable software.',
    'Beyond coursework, I focus on disciplined experimentation: building browser-based computer vision tools with MediaPipe and Canvas, engineering full-stack web and offline-ready mobile applications, and researching fault-tolerant multi-drone rescue coordination.',
    'I am actively seeking paid internships, research collaborations, and software engineering opportunities where I can contribute to real-world products while growing alongside experienced engineering teams.',
  ],
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Computer Vision & Gesture Interaction',
    'Full-Stack & Offline-Ready Software Development',
    'Distributed Systems & Fault Tolerance',
  ],
};
