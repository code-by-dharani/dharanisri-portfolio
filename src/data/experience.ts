export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  duration: string;
  statusLabel: string;
  responsibilities: string[];
  technologies: string[];
  mentorDetails: string;
  learningOutcomes: string[];
  achievements: string[];
  certificateUrl: string;
}

/**
 * Add future internships and professional experiences to this array.
 * Only verified information should be recorded; leave optional arrays empty
 * until you are ready to populate them.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: 'neowep-ai-ml-intern',
    organization: 'Neowep Software Technology, Dharmapuri, Tamil Nadu',
    role: 'AI & Machine Learning Intern',
    duration: '20 Nov – 8 Dec 2026',
    statusLabel: 'Internship (Resume 2026)',
    responsibilities: [
      'Participated in an industry internship focused on AI and Machine Learning.',
      'Demonstrated technical and analytical skills through project submissions and regular activities.',
      'Completed assigned work with attention to guidelines and deadlines.',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Machine Learning'],
    mentorDetails: '',
    learningOutcomes: [
      'Strengthened applied AI and Machine Learning workflows through guided internship submissions.',
    ],
    achievements: [
      'Received a Letter of Recommendation for performance, initiative, and learning attitude.',
    ],
    certificateUrl: '',
  },
  {
    id: 'maiyyam-ai-trainee',
    organization: 'Maiyyam',
    role: 'AI Trainee',
    duration: 'November 20 – December 8, 2026',
    statusLabel: 'Training Record',
    responsibilities: [],
    technologies: [],
    mentorDetails: '',
    learningOutcomes: [],
    achievements: [],
    certificateUrl: '',
  },
];
