export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  detail: string;
  kind: 'Education' | 'Research' | 'Milestone';
}

export const educationTimeline: TimelineItem[] = [
  {
    id: 'mtech-srec',
    period: '2025 – 2030',
    title: 'Integrated M.Tech in Computer Science and Engineering',
    organization: 'Sri Ramakrishna Engineering College (M.Tech dept of SREC)',
    detail:
      'Postgraduate studies focused on Artificial Intelligence, Machine Learning, data analysis, software engineering, computer vision, and distributed systems research in Tamil Nadu, India.',
    kind: 'Education',
  },
  {
    id: 'raft-research',
    period: 'In Development',
    title: 'Autonomous Drone Swarm — Rescue System Research',
    organization: 'M.Tech Research Project',
    detail:
      'Developed Raft consensus simulation, tested leader election, simulated drone failure scenarios, and evaluated network consistency. Next milestone: ROS 2 DDS integration interface.',
    kind: 'Research',
  },
  {
    id: 'applied-projects',
    period: '2026',
    title: 'Applied Software & Computer Vision Portfolio',
    organization: 'Independent Engineering & Open Repositories',
    detail:
      'Built and published browser-based MediaPipe computer vision tools, a Python execution visualizer, an offline Android order-book app with GitHub Actions APK builds, and the live DOLITO ICE WORLD ordering platform.',
    kind: 'Milestone',
  },
];
