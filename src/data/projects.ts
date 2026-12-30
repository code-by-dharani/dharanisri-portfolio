export type ProjectCategory =
  | 'All'
  | 'AI and Machine Learning'
  | 'Computer Vision'
  | 'Full-stack Development'
  | 'Developer Tools'
  | 'Frontend Development'
  | 'Research'
  | 'Android Development';

export type ProjectVisualKey =
  | 'dolito-web'
  | 'air-sketch'
  | 'code-visualizer'
  | 'emergency-alarm'
  | 'write-see'
  | 'lightning-hand'
  | 'dolito-offline'
  | 'hand-garden'
  | 'expressions-python'
  | 'drone-swarm'
  | 'fake-news';

export interface ArchitectureNode {
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  primaryCategory: Exclude<ProjectCategory, 'All'>;
  status:
    | 'Live Application'
    | 'Public Repository'
    | 'APK Workflow Verified'
    | 'Documentation Published'
    | 'Learning Repository'
    | 'In Development';
  featured?: boolean;
  repoVisibility?: 'Private' | 'Public' | 'Research';
  summary: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualKey: ProjectVisualKey;
  problemStatement: string;
  objective: string;
  proposedSolution: string;
  implementedFeatures: string[];
  architecture: ArchitectureNode[];
  workflow: string[];
  challenges: string[];
  learningOutcomes: string[];
  futureImprovements: string[];
  note?: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'AI and Machine Learning',
  'Computer Vision',
  'Full-stack Development',
  'Developer Tools',
  'Frontend Development',
  'Research',
  'Android Development',
];

export const projects: ProjectItem[] = [
  {
    id: 'dolito-ice-world',
    number: '01',
    title: 'DOLITO ICE WORLD',
    shortTitle: 'DOLITO ICE WORLD',
    categories: ['Full-stack Development'],
    primaryCategory: 'Full-stack Development',
    status: 'Live Application',
    featured: true,
    repoVisibility: 'Private',
    summary:
      'A full-stack café and handcrafted ice-pop ordering platform featuring QR-based table ordering, kitchen order management, owner administration, payment integration, and offline capabilities.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Firebase',
      'Firestore',
      'Razorpay',
      'Cloud Run',
      'Progressive Web App',
    ],
    githubUrl: 'https://github.com/code-by-dharani/DOLITO-ICE-WORLD',
    liveUrl: 'https://remix-dolito-ice-world-601005935702.asia-southeast1.run.app',
    visualKey: 'dolito-web',
    problemStatement:
      'Walk-in and seated café customers often experience delays when ordering manually during peak hours, while kitchen staff and owners need coordinated order tracking and administration in one unified system.',
    objective:
      'Deliver a responsive, installable ordering platform that connects customer table ordering, live kitchen preparation workflows, and owner management in real time.',
    proposedSolution:
      'Built a React and TypeScript Progressive Web Application with Node.js/Express.js and Firebase/Firestore deployed on Cloud Run, separating customer ordering, kitchen dashboard, and owner administration views.',
    implementedFeatures: [
      'Customer ordering interface with QR code generation and menu management',
      'Kitchen workflows and live order management dashboard',
      'Owner administration dashboard with authentication',
      'Razorpay payment integration',
      'Progressive Web App offline capabilities',
    ],
    architecture: [
      { label: 'Customer QR UI', sublabel: 'React + TypeScript PWA' },
      { label: 'Firestore Sync', sublabel: 'Firebase Data Layer' },
      { label: 'Kitchen Dashboard', sublabel: 'Order Queue & Prep' },
      { label: 'Owner Admin', sublabel: 'Menu & Management' },
    ],
    workflow: [
      'Customer scans table QR code and selects handcrafted ice pops or menu items.',
      'Order is submitted through the ordering interface with payment integration.',
      'Firestore updates synchronize active orders to the kitchen dashboard.',
      'Owner monitors operations and administration through the dedicated dashboard.',
    ],
    challenges: [
      'Coordinating separate role experiences (customer, kitchen, owner) within one maintainable application.',
      'Supporting Progressive Web App responsiveness across mobile and counter devices.',
    ],
    learningOutcomes: [
      'End-to-end full-stack deployment on Cloud Run with Firebase and Firestore.',
      'Designing practical ordering workflows tailored to a real café use case.',
    ],
    futureImprovements: [
      'Publish curated interface walkthrough screenshots once approved for public display.',
      'Expand reporting and menu analytics inside the owner dashboard.',
    ],
    note: 'Source repository is private and is not exposed publicly. Use the live application link to explore the platform directly.',
  },
  {
    id: 'air-sketch',
    number: '02',
    title: 'Air Sketch',
    shortTitle: 'Air Sketch',
    categories: ['Computer Vision', 'Frontend Development'],
    primaryCategory: 'Computer Vision',
    status: 'Public Repository',
    featured: true,
    repoVisibility: 'Public',
    summary:
      'A browser-based computer vision drawing application that enables users to sketch in the air using real-time webcam hand tracking and gesture controls.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'MediaPipe Hands', 'HTML Canvas', 'Webcam API'],
    githubUrl: 'https://github.com/code-by-dharani/Air-Sketch',
    visualKey: 'air-sketch',
    problemStatement:
      'Standard digital sketching requires a mouse, touchpad, or stylus, limiting touchless and expressive interaction possibilities inside the browser.',
    objective:
      'Create a lightweight, zero-install browser canvas controlled entirely through webcam hand landmarks and natural hand gestures.',
    proposedSolution:
      'Integrated MediaPipe Hands in a single-page HTML5 Canvas application that smooths and resamples finger trajectories, classifies gestures, and renders artwork dynamically.',
    implementedFeatures: [
      'Real-time webcam hand landmark tracking via MediaPipe Hands',
      'Index-finger air drawing with path smoothing and resampling',
      'Fist gesture transformation converting strokes into watercolor-style artwork',
      'Palm swipe gesture to clear the canvas',
      'Zero backend requirement — runs directly inside modern browsers',
    ],
    architecture: [
      { label: 'Webcam Stream', sublabel: 'Browser Media Input' },
      { label: 'MediaPipe Hands', sublabel: '21 Landmark Tracking' },
      { label: 'Gesture Classifier', sublabel: 'Index / Fist / Palm' },
      { label: 'Canvas Renderer', sublabel: 'Smooth Stroke & FX' },
    ],
    workflow: [
      'User launches the page and grants webcam permission.',
      'MediaPipe detects hand landmarks on each video frame.',
      'Gesture classifier identifies index drawing, fist transformation, or palm clear.',
      'Canvas API draws live previews and finalized watercolor-styled strokes.',
    ],
    challenges: [
      'Filtering hand landmark jitter while preserving responsive real-time drawing.',
      'Distinguishing extended finger and closed fist gestures reliably across lighting conditions.',
    ],
    learningOutcomes: [
      'Hands-on integration of MediaPipe Hands with browser Canvas rendering loops.',
      'Geometric gesture classification using landmark distance ratios.',
    ],
    futureImprovements: [
      'Add color palette selection via pinch or toolbar controls.',
      'Support saving rendered artwork directly as PNG downloads.',
    ],
  },
  {
    id: 'code-execution-visualizer',
    number: '03',
    title: 'Code Execution Visualizer',
    shortTitle: 'Code Execution Visualizer',
    categories: ['Developer Tools', 'Full-stack Development'],
    primaryCategory: 'Developer Tools',
    status: 'Public Repository',
    featured: true,
    repoVisibility: 'Public',
    summary:
      'An interactive Python learning and debugging tool built with Flask and CodeMirror that traces code execution line by line with variables, memory, call stack, and timeline navigation.',
    technologies: ['Python 3', 'Flask', 'CodeMirror', 'HTML5', 'CSS3', 'JavaScript', 'JSON'],
    githubUrl: 'https://github.com/code-by-dharani/Code-Execution-Visualizer',
    visualKey: 'code-visualizer',
    problemStatement:
      'Learners often struggle to mentally track how variable bindings, memory references, and function call stacks change during Python program execution.',
    objective:
      'Provide a clear, interactive browser tool that lets students step through Python execution forward and backward while inspecting program state.',
    proposedSolution:
      'Built a modular Flask backend containing dedicated executor modules (`parser.py`, `tracer.py`, `memory.py`, `stack.py`, `output.py`) paired with a CodeMirror editor and timeline slider UI.',
    implementedFeatures: [
      'Interactive CodeMirror editor with Python syntax highlighting',
      'Step-by-step execution tracing with timeline slider navigation',
      'Variable value inspection after each executed line',
      'Memory address display and tracking',
      'Call-stack visualization during function invocations',
      'Output console capture alongside syntax and runtime error reporting',
    ],
    architecture: [
      { label: 'CodeMirror UI', sublabel: 'Editor & Timeline' },
      { label: 'Flask API', sublabel: 'app.py Request Layer' },
      { label: 'Executor Engine', sublabel: 'parser / tracer' },
      { label: 'State Snapshot', sublabel: 'memory / stack / output' },
    ],
    workflow: [
      'User enters Python code inside the CodeMirror editor.',
      'Flask routes code through parser and tracer modules to capture execution frames.',
      'Each frame records active line, variable values, memory references, call stack, and stdout.',
      'User scrubs the timeline slider to inspect state changes step by step.',
    ],
    challenges: [
      'Structuring execution state snapshots cleanly as JSON for responsive frontend playback.',
      'Handling both syntax and runtime errors gracefully inside the tracer pipeline.',
    ],
    learningOutcomes: [
      'Modular Python backend architecture separating parsing, tracing, stack, and memory logic.',
      'Connecting developer tooling APIs with interactive frontend state visualization.',
    ],
    futureImprovements: [
      'Expand automated test coverage inside the repository tests directory.',
      'Support step breakpoints and richer object-reference diagrams.',
    ],
  },
  {
    id: 'industry-emergency-alarm',
    number: '04',
    title: 'Industry Emergency Alarm Management System',
    shortTitle: 'Emergency Alarm System',
    categories: ['Full-stack Development'],
    primaryCategory: 'Full-stack Development',
    status: 'Documentation Published',
    repoVisibility: 'Public',
    summary:
      'A Flask and MySQL industrial emergency management application design focused on alarm monitoring, incident tracking, personnel records, and response team coordination.',
    technologies: ['Python', 'Flask', 'MySQL', 'Bootstrap', 'HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/code-by-dharani/IndustryEmergencyAlarmSystem',
    visualKey: 'emergency-alarm',
    problemStatement:
      'Industrial facilities require organized tracking of emergency locations, sensor alerts, personnel assignments, and incident logs to coordinate timely responses.',
    objective:
      'Design a structured web system supporting centralized alarm monitoring, incident documentation, and response team management using relational storage.',
    proposedSolution:
      'Outlined a Flask and MySQL application with Bootstrap templates covering dashboards, employee and department records, sensors, alarms, incidents, response teams, and reports.',
    implementedFeatures: [
      'Documented dashboard and module structure in repository README',
      'Employee and department management modules specified',
      'Sensor monitoring and alarm management workflow',
      'Incident tracking and response team organization',
      'Reporting view and MySQL schema plan (`industry_emergency_alarm.sql`)',
    ],
    architecture: [
      { label: 'Web Templates', sublabel: 'Bootstrap + HTML/CSS' },
      { label: 'Flask Routes', sublabel: 'app.py Controller' },
      { label: 'MySQL Schema', sublabel: 'Relational Records' },
      { label: 'Reports View', sublabel: 'Incident Logs' },
    ],
    workflow: [
      'Departments, employees, and response teams are organized in the relational model.',
      'Sensors and alarms map to specific emergency locations and types.',
      'Incidents record alert events and responsible personnel actions.',
      'Reports summarize recorded incident and response history.',
    ],
    challenges: [
      'Modeling clean relational links across departments, employees, sensors, alarms, and incidents.',
    ],
    learningOutcomes: [
      'Structuring multi-template Flask applications around relational database entities.',
      'Documenting full system layouts clearly for reproducibility.',
    ],
    futureImprovements: [
      'Push the complete Flask source files, SQL script, and requirements to the public repository.',
      'Add setup screenshots and role-based access documentation.',
    ],
    note: 'The public GitHub repository currently contains the LICENSE and detailed README project specification. Source files (`app.py`, templates, and SQL script) are not yet uploaded to the public branch.',
  },
  {
    id: 'write-it-see-it',
    number: '05',
    title: 'Write It, See It',
    shortTitle: 'Write It, See It',
    categories: ['Computer Vision', 'AI and Machine Learning', 'Frontend Development'],
    primaryCategory: 'Computer Vision',
    status: 'Public Repository',
    featured: true,
    repoVisibility: 'Public',
    summary:
      'An interactive air-writing application combining MediaPipe hand tracking and Tesseract.js OCR to recognize words written in mid-air and reveal visual feedback.',
    technologies: ['JavaScript', 'MediaPipe Hands', 'Tesseract.js', 'HTML Canvas', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/code-by-dharani/write-it-see-it',
    visualKey: 'write-see',
    problemStatement:
      'Turning freehand air-written strokes into readable text inside a browser requires combining gesture tracking, stroke smoothing, and client-side optical character recognition.',
    objective:
      'Allow users to write words in the air via webcam, confirm or discard strokes, run in-browser OCR, and view visual word-to-icon reveals.',
    proposedSolution:
      'Combined MediaPipe Hands (`@mediapipe/hands`), HTML Canvas ink rendering, Levenshtein word lookup matching, and Tesseract.js v5 OCR inside a self-contained web application.',
    implementedFeatures: [
      'Real-time webcam hand tracking and gesture classification',
      'Live ink stroke rendering with point smoothing and subpath centroiding',
      'In-browser optical character recognition powered by Tesseract.js',
      'Interactive controls to start camera, discard strokes, or trigger word reveal',
      'Fuzzy word lookup using Levenshtein distance for visual reveal feedback',
    ],
    architecture: [
      { label: 'Hand Input', sublabel: 'MediaPipe + Camera' },
      { label: 'Ink Buffer', sublabel: 'Smoothed Canvas Path' },
      { label: 'OCR Engine', sublabel: 'Tesseract.js v5' },
      { label: 'Word Reveal', sublabel: 'Levenshtein Match & UI' },
    ],
    workflow: [
      'User starts the webcam and draws letters in the air with hand gestures.',
      'Points are smoothed and rendered onto an offscreen OCR canvas.',
      'Tesseract.js recognizes the written word directly in the browser.',
      'Recognized text is matched and displayed through visual reveal feedback.',
    ],
    challenges: [
      'Preparing clean contrast and bounding on the OCR canvas so air-drawn strokes are legible to Tesseract.js.',
      'Handling slight OCR misspellings through Levenshtein distance matching.',
    ],
    learningOutcomes: [
      'Combining client-side computer vision and browser OCR without any server API cost.',
      'Designing interactive confirmation controls (Discard / Show it) around noisy real-time input.',
    ],
    futureImprovements: [
      'Expand the visual word-to-icon dictionary.',
      'Add gesture shortcuts for confirming multi-letter words smoothly.',
    ],
  },
  {
    id: 'lightning-hand',
    number: '06',
    title: 'Lightning Hand / Electric Hand',
    shortTitle: 'Lightning Hand',
    categories: ['Computer Vision', 'Frontend Development'],
    primaryCategory: 'Computer Vision',
    status: 'Public Repository',
    repoVisibility: 'Public',
    summary:
      'An interactive webcam hand-tracking experience (`Static Hand — Electric FX`) that renders branching animated lightning bolts and sparks around detected hand landmarks.',
    technologies: ['JavaScript', 'MediaPipe Hands', 'HTML Canvas', 'HTML5', 'CSS3'],
    githubUrl: 'https://github.com/code-by-dharani/lightning-hand',
    visualKey: 'lightning-hand',
    problemStatement:
      'Exploring expressive real-time visual effects driven by natural human movement inside a lightweight browser page.',
    objective:
      'Render responsive electric bolt arcs and spark particle physics locked to smoothed hand landmark coordinates.',
    proposedSolution:
      'Paired MediaPipe Hands with procedural canvas bolt generation (`buildBolt`, `maybeBranch`), spark particles, landmark smoothing, and selectable color palette modes.',
    implementedFeatures: [
      'Real-time MediaPipe webcam hand detection with smoothed landmarks',
      'Procedural branching lightning bolt rendering across hand coordinates',
      'Dynamic spark particle spawning and frame updates',
      'Three selectable visual effect modes: Blue, Violet, and White-hot',
    ],
    architecture: [
      { label: 'Camera Stream', sublabel: 'MediaPipe Camera Utils' },
      { label: 'Landmark Smoother', sublabel: 'Stable Tracking Points' },
      { label: 'Bolt Generator', sublabel: 'Recursive Branching' },
      { label: 'Particle Canvas', sublabel: 'Sparks & Mode Palettes' },
    ],
    workflow: [
      'User enables the webcam and picks Blue, Violet, or White-hot mode.',
      'MediaPipe extracts hand landmarks and applies frame smoothing.',
      'Bolt generator constructs branched arcs between tracked points.',
      'Canvas animates sparks and electric glow in real time.',
    ],
    challenges: [
      'Keeping procedural branching visuals smooth at webcam frame rates.',
      'Balancing landmark smoothing to reduce flicker without introducing lag.',
    ],
    learningOutcomes: [
      'Procedural geometry and particle physics animation on HTML Canvas.',
      'Building real-time visual modes around live MediaPipe hand coordinates.',
    ],
    futureImprovements: [
      'Add gesture intensity scaling based on hand openness or velocity.',
      'Update repository README to reflect the live MediaPipe Canvas implementation details.',
    ],
  },
  {
    id: 'dolito-offline-order-book',
    number: '07',
    title: 'DOLITO ICE WORLD — Offline Order Book',
    shortTitle: 'DOLITO Offline Order Book',
    categories: ['Android Development', 'Full-stack Development'],
    primaryCategory: 'Android Development',
    status: 'APK Workflow Verified',
    featured: true,
    repoVisibility: 'Public',
    summary:
      'A standalone offline-first Android application built for shop staff to take verbal walk-in orders, calculate bills automatically, save order history locally, and manage kitchen preparation.',
    technologies: ['Android', 'Java 17', 'Gradle 8.9', 'HTML', 'GitHub Actions'],
    githubUrl: 'https://github.com/code-by-dharani/Offline-order-taking-',
    visualKey: 'dolito-offline',
    problemStatement:
      'Counter staff taking quick spoken walk-in orders need a fast, reliable billing and kitchen checklist tool that works completely without customer QR scanning, logins, or active internet access.',
    objective:
      'Build an independent Android-first order book with bundled menu pricing, local persistence, automatic totals, and automated APK builds.',
    proposedSolution:
      'Developed an Android project (`com.dolito.offlineorders`, API 23–35) with bundled menu assets, touch-friendly quantity controls, local order history, kitchen checklist, and a passing GitHub Actions APK workflow.',
    implementedFeatures: [
      'Touch-friendly dish selection with quantity plus/minus controls',
      'Automatic bill total calculation from bundled offline menu prices',
      'Local saved order history on the device',
      'Kitchen preparation checklist for marking ordered items',
      'Zero dependency on customer QR, customer login, Firebase, or internet',
      'Automated GitHub Actions workflow (`DOLITO Offline Order Book APK`) producing debug APKs',
    ],
    architecture: [
      { label: 'Android Shell', sublabel: 'Java 17 · API 23–35' },
      { label: 'Bundled Menu', sublabel: 'Offline Assets' },
      { label: 'Local Storage', sublabel: 'Saved Order History' },
      { label: 'GitHub Actions', sublabel: 'Debug APK Artifact' },
    ],
    workflow: [
      'Staff opens the app offline and taps menu items during verbal order-taking.',
      'Quantities and bill totals update automatically from bundled menu pricing.',
      'Order is saved locally on the device and appears in the kitchen checklist.',
      'GitHub Actions compiles and publishes `DOLITO-OFFLINE-ORDER-BOOK-APK` on build.',
    ],
    challenges: [
      'Keeping the offline order book strictly independent of the live QR-ordering web platform.',
      'Configuring reliable Gradle 8.9 / Java 17 Android CI builds in GitHub Actions.',
    ],
    learningOutcomes: [
      'Android packaging (`com.dolito.offlineorders`) and automated APK artifact workflows.',
      'Designing practical offline-first UX for fast counter operations.',
    ],
    futureImprovements: [
      'Add daily sales summary export directly from local history.',
      'Refine menu item search and quick-filter tabs for busy rush hours.',
    ],
  },
  {
    id: 'hand-garden',
    number: '08',
    title: 'Hand Garden',
    shortTitle: 'Hand Garden',
    categories: ['Computer Vision', 'Frontend Development'],
    primaryCategory: 'Computer Vision',
    status: 'Public Repository',
    repoVisibility: 'Public',
    summary:
      'A nature-inspired interactive web project combining MediaPipe hand tracking and HTML Canvas to draw procedural stems and blooming flowers responding to extended fingers.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'MediaPipe Hands', 'HTML Canvas'],
    githubUrl: 'https://github.com/code-by-dharani/hand-garden',
    visualKey: 'hand-garden',
    problemStatement:
      'Combining organic procedural graphics with webcam hand detection to create a calm, responsive frontend interaction.',
    objective:
      'Render botanical stems and layered petals on an HTML Canvas modulated by real-time finger-count gestures.',
    proposedSolution:
      'Implemented a single-file browser app (`hand-garden.html`) using MediaPipe Hands, `countExtendedFingers` detection, and procedural drawing functions (`drawStem`, `petalPath`, `drawFlower`) with dynamic color blending.',
    implementedFeatures: [
      'Real-time webcam hand tracking via MediaPipe Hands',
      'Extended finger counting (`countExtendedFingers`) for gesture input',
      'Procedural botanical drawing (`drawStem`, `petalPath`, `drawFlower`)',
      'Color mixing and shading helpers (`mixColor`, `shade`, `hexToRgb`)',
      'Responsive canvas resizing and single-click Start Camera launch',
    ],
    architecture: [
      { label: 'Webcam Feed', sublabel: 'Camera Utils' },
      { label: 'Finger Counter', sublabel: 'MediaPipe Landmarks' },
      { label: 'Color Mixer', sublabel: 'RGB Blend & Shade' },
      { label: 'Garden Canvas', sublabel: 'Stems & Petals' },
    ],
    workflow: [
      'User opens `hand-garden.html` and clicks Start Camera.',
      'MediaPipe detects hand landmarks and counts extended fingers.',
      'Procedural renderer draws stems, blended petals, and shading on the canvas.',
    ],
    challenges: [
      'Generating smooth organic petal curves and layered shades directly via Canvas 2D primitives.',
    ],
    learningOutcomes: [
      'Procedural botanical rendering and color manipulation in JavaScript.',
      'Translating simple gesture metrics into expressive visual feedback.',
    ],
    futureImprovements: [
      'Update repository README to document the MediaPipe hand-tracking features.',
      'Add downloadable snapshot export for created floral compositions.',
    ],
  },
  {
    id: 'expressions-in-python',
    number: '09',
    title: 'Expressions in Python',
    shortTitle: 'Expressions in Python',
    categories: ['Developer Tools'],
    primaryCategory: 'Developer Tools',
    status: 'Learning Repository',
    repoVisibility: 'Public',
    summary:
      'A foundational Python learning repository organizing practice scripts and notebooks covering basic expressions, list manipulation, and loops.',
    technologies: ['Python', 'Jupyter Notebook'],
    githubUrl: 'https://github.com/code-by-dharani/expressions-in-python',
    visualKey: 'expressions-python',
    problemStatement:
      'Building a consistent reference set of core Python syntax and problem-solving exercises during foundational study.',
    objective:
      'Practice and document fundamental Python expressions, loops, and list operations in a structured repository.',
    proposedSolution:
      'Maintained concise Python scripts (`basic.py`, `list_manipulation.py`, `python.py`) and an interactive Jupyter notebook (`loops.ipynb`).',
    implementedFeatures: [
      'Basic Python expression practice (`basic.py`, `python.py`)',
      'List manipulation exercises (`list_manipulation.py`)',
      'Interactive loops workbook (`loops.ipynb`)',
    ],
    architecture: [
      { label: 'Core Scripts', sublabel: 'basic.py / python.py' },
      { label: 'Data Structures', sublabel: 'list_manipulation.py' },
      { label: 'Notebook', sublabel: 'loops.ipynb' },
    ],
    workflow: [
      'Run individual `.py` practice files locally using Python 3.',
      'Open `loops.ipynb` in Jupyter or Google Colab to step through loop exercises.',
    ],
    challenges: ['Keeping learning scripts concise and clearly grouped by programming concept.'],
    learningOutcomes: [
      'Reinforced Python control flow, iteration patterns, and list manipulation fundamentals.',
    ],
    futureImprovements: [
      'Add a short README index explaining each script and exercise.',
      'Complete or remove the currently empty `socket.py` stub file.',
    ],
    note: 'Presented transparently as a Python programming learning repository rather than a production application.',
  },
  {
    id: 'autonomous-drone-swarm',
    number: '10',
    title: 'Autonomous Drone Swarm — Rescue System',
    shortTitle: 'Autonomous Drone Swarm',
    categories: ['Research', 'AI and Machine Learning'],
    primaryCategory: 'Research',
    status: 'In Development',
    featured: true,
    repoVisibility: 'Research',
    summary:
      'An M.Tech research project investigating distributed decision-making, Raft leader election, fault tolerance, and network consistency for multi-drone rescue coordination.',
    technologies: ['Python', 'Raft Consensus', 'ROS 2', 'DDS', 'Distributed Systems', 'Multi-Agent Systems'],
    visualKey: 'drone-swarm',
    problemStatement:
      'Coordinating multiple autonomous rescue agents without a fragile single point of failure requires resilient consensus and leader re-election when individual nodes drop out.',
    objective:
      'Simulate and evaluate Raft-based consensus coordination for multi-drone rescue scenarios before integrating with ROS 2 DDS communication middleware.',
    proposedSolution:
      'Implemented a Python-based Raft simulation to study leader election, drone failure recovery, and log/network consistency across simulated agents, preparing for ROS 2 DDS integration.',
    implementedFeatures: [
      'Raft consensus simulation developed in Python',
      'Leader election behavior tested across simulated nodes',
      'Drone failure scenarios simulated to inspect fault-tolerant re-election',
      'Network consistency testing performed in simulation',
    ],
    architecture: [
      { label: 'Rescue Agents', sublabel: 'Simulated Drone Nodes' },
      { label: 'Raft Layer', sublabel: 'Leader Election & Logs' },
      { label: 'Fault Testing', sublabel: 'Dropout & Consistency' },
      { label: 'Next: ROS 2 DDS', sublabel: 'Planned Integration' },
    ],
    workflow: [
      'Simulated drone nodes initialize and run Raft election timeouts.',
      'A leader node is elected to coordinate consensus state across followers.',
      'Simulated node failures trigger heartbeat timeouts and re-election.',
      'Upcoming milestone connects state messaging to a ROS 2 DDS interface.',
    ],
    challenges: [
      'Ensuring consistent leader re-election and state agreement under simulated node failures.',
      'Bridging simulation abstractions cleanly toward ROS 2 DDS communication semantics.',
    ],
    learningOutcomes: [
      'Practical grounding in distributed consensus, failure handling, and multi-agent coordination.',
      'Structuring incremental M.Tech research milestones from simulation to middleware integration.',
    ],
    futureImprovements: [
      'Build and test the ROS 2 DDS integration interface (next milestone).',
      'Document reproducible benchmark scenarios once middleware testing is complete.',
    ],
    note: 'Status: In Development. This research currently consists of simulation and testing work; real-world drone deployment and physical rescue operations have not been performed.',
  },
  {
    id: 'fake-news-detection',
    number: '11',
    title: 'Fake News Detection Using Machine Learning',
    shortTitle: 'Fake News Detection',
    categories: ['AI and Machine Learning'],
    primaryCategory: 'AI and Machine Learning',
    status: 'In Development',
    repoVisibility: 'Research',
    summary:
      'A planned natural language processing and machine learning project exploring text classification pipelines to distinguish news content categories.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'NLP', 'Machine Learning'],
    visualKey: 'fake-news',
    problemStatement:
      'The rapid spread of unverified text content motivates reproducible, transparent NLP classification workflows that can be evaluated rigorously.',
    objective:
      'Design, train, and evaluate a baseline machine learning classification pipeline using Python, Pandas, and Scikit-learn.',
    proposedSolution:
      'Structured as a staged NLP workflow covering text preprocessing, feature extraction, baseline classifier training, and honest error analysis.',
    implementedFeatures: [
      'Project scope and planned technology stack defined',
      'Implementation and dataset evaluation pipeline currently in development',
    ],
    architecture: [
      { label: 'Text Input', sublabel: 'News Dataset (Planned)' },
      { label: 'Preprocessing', sublabel: 'Pandas & NLP Cleaning' },
      { label: 'Classifier', sublabel: 'Scikit-learn (Planned)' },
      { label: 'Evaluation', sublabel: 'Metrics & Analysis' },
    ],
    workflow: [
      'Collect and inspect an appropriate public benchmark dataset.',
      'Clean and vectorize news text with reproducible NLP preprocessing.',
      'Train baseline Scikit-learn classification models.',
      'Publish verified metrics and repository code only after completion.',
    ],
    challenges: [
      'Avoiding dataset bias and ensuring honest generalization evaluation.',
    ],
    learningOutcomes: [
      'Structuring disciplined ML project milestones before claiming results.',
    ],
    futureImprovements: [
      'Complete implementation, publish code to GitHub, and add verified evaluation results.',
    ],
    note: 'Status: In Development. No datasets, model accuracy scores, or experimental results are reported until implementation and verification are complete.',
  },
];
