export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

/**
 * Edit this file to add or refine demonstrated skills.
 * Artificial proficiency percentages are intentionally omitted.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used across coursework, tools, and applications.',
    items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'ai-ml',
    title: 'AI, Machine Learning & Data',
    description: 'Foundational modeling, data analysis, visualization, and NLP exploration.',
    items: [
      'Machine Learning',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Regression',
      'Classification',
      'NLP',
    ],
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    description: 'Real-time webcam landmark tracking and gesture-driven canvas applications.',
    items: ['MediaPipe', 'Hand Tracking', 'Gesture Recognition', 'HTML Canvas'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Modern frontend interfaces and full-stack web application backends.',
    items: [
      'React',
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Flask',
    ],
  },
  {
    id: 'database',
    title: 'Database & Cloud Data',
    description: 'Relational schemas and real-time cloud document storage.',
    items: ['MySQL', 'Firebase', 'Firestore'],
  },
  {
    id: 'tools',
    title: 'Tools & Environments',
    description: 'Version control, notebooks, development environments, and Linux workflows.',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'Google Colab', 'Ubuntu', 'WSL'],
  },
  {
    id: 'research-systems',
    title: 'Research and Systems',
    description: 'Distributed coordination concepts explored in postgraduate research.',
    items: ['Raft Consensus', 'Distributed Systems', 'ROS 2', 'DDS'],
  },
];
