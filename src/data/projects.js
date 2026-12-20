const projects = [
  {
    id: 1,
    title: 'XMS AI UI — LLM-Powered Telemetry Analysis',
    description: 'A conversational AI assistant for exploring device telemetry, paired with an admin console for user roles, data retention, and account support.',
    problem: 'Finding useful patterns in device telemetry can require navigating dashboards or writing specialized queries. Teams also need controls for managing access to operational data and the assistant.',
    whatItDoes: [
      'Lets users ask natural-language questions about RAM, CPU trends, and device health, with suggested prompts to get started.',
      'Connects to local models such as Ollama with Phi-3 and supports agentic assistant workflows.',
      'Provides an admin dashboard for role management, configurable telemetry and RAG-data retention, and password-reset requests.',
      'Supports read-only telemetry queries, visualizations, reports, authentication, and audit logging.',
    ],
    howItWorks: 'Built with Python and Flask, the application combines LangChain, LLM workflows, retrieval-augmented generation, and tool calling to answer telemetry questions. It stores telemetry in PostgreSQL and TimescaleDB, exposes REST APIs and Server-Sent Events, and provides role-based controls for users and data retention.',
    images: [
      {
        src: '/images/xms-ai-chat-interface.png',
        alt: 'FuzzyLabs AI chat interface with suggested questions about RAM usage, CPU trends, and device health, plus Local (Ollama) and Phi-3 model selectors.',
        caption: 'Conversational telemetry assistant with a local Ollama/Phi-3 option.',
      },
      {
        src: '/images/xms-ai-admin-dashboard.png',
        alt: 'XMS AI admin dashboard showing user role counts, data-retention controls, and password-reset request management.',
        caption: 'Admin console for roles, data-retention policy, and password-reset requests.',
      },
    ],
    tags: ['Python', 'LangChain', 'RAG', 'PostgreSQL'],
    tech: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'Flask', icon: 'devicon-flask-original colored' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
    ],
    live: null,
    github: 'https://github.com/SALAUDDIN06',
  },
  {
    id: 2,
    title: 'YOLO11 — Tomato Detection & Ripeness Classification',
    description: 'A lightweight, data-centric YOLO11 framework that detects tomatoes and classifies them as Unripe, Ripe, or Reject in real farm imagery.',
    images: [
      {
        src: '/images/yolo11-detection-predictions.png',
        alt: 'YOLO11 prediction examples labeling tomatoes as Unripe, Ripe, and Reject.',
        caption: 'YOLO11 prediction outputs across the three tomato maturity classes.',
      },
      {
        src: '/images/yolo11-performance-metrics.png',
        alt: 'YOLO11 results table showing class-level precision, recall, and F1, plus overall mAP, model size, parameters, and speed.',
        caption: 'Per-class and overall quantitative evaluation.',
      },
      {
        src: '/images/yolo11-model-comparison.png',
        alt: 'Comparison of YOLOv8-MR and the proposed YOLO11 model across accuracy, size, parameters, speed, architecture, and approach.',
        caption: 'Comparison with the YOLOv8-MR baseline.',
      },
    ],
    problem: 'Tomato maturity can be difficult to assess consistently in farm images with changing light, cluttered backgrounds, occlusion, and overlapping fruit. Manual inspection is also time-consuming and subjective.',
    whatItDoes: [
      'Detects tomatoes and classifies them as Unripe, Ripe, or Reject (damaged or spoiled).',
      'Uses a self-collected field dataset with class balancing and image augmentation.',
      'Visualizes detections with bounding boxes and maturity labels.',
    ],
    howItWorks: 'The native YOLO11 Nano architecture is trained with transfer learning on field images split into 80% training, 10% validation, and 10% testing. Augmentations such as color and lighting changes, flips, scaling, shadows, and noise help the model handle field variation.',
    results: [
      {
        label: 'Overall test metrics',
        value: 'P · R · F1: 0.96',
        detail: 'mAP 0.90; Unripe/Ripe 1.00, Reject 0.90',
      },
      {
        label: 'YOLO11 Nano',
        value: '185.6 FPS',
        detail: '4.3 MB · 1.7M parameters',
      },
      {
        label: 'vs. YOLOv8-MR',
        value: 'mAP 90% vs 88.9%',
        detail: '185.6 vs 121.13 FPS · 1.7M vs 2.83M parameters',
      },
    ],
    tags: ['Python', 'PyTorch', 'YOLO11', 'OpenCV'],
    tech: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'PyTorch', icon: 'devicon-pytorch-plain colored' },
      { name: 'OpenCV', icon: 'devicon-opencv-plain colored' },
    ],
    live: null,
    github: 'https://github.com/SALAUDDIN06',
  },
  {
    id: 3,
    title: 'MindEase — Coping Strategies & Mental Health',
    description: 'A study of how coping strategies relate to loneliness and mental well-being in middle-aged and older adults, supported by predictive modeling on 15,000 samples.',
    problem: 'The study examines how emotion-focused, problem-focused, and avoidant coping relate to loneliness and mental well-being among middle-aged and older adults.',
    whatItDoes: [
      'Analyzes relationships between coping strategies, loneliness, and mental health.',
      'Compares KNN, XGBoost, Random Forest, and Linear Regression models.',
      'Reports model performance for the full dataset and age groups 35–55 and 55+.',
    ],
    howItWorks: 'The study used a correlational design with simple random sampling. Analysis included t-tests and Pearson product-moment correlation, alongside exploratory data analysis, visualization, model selection, and validation.',
    results: [
      {
        label: 'Full dataset · 15,000 samples',
        value: 'KNN · 99.82% accuracy',
        detail: 'MAE 0.09 · R² 1.00',
      },
      {
        label: 'Middle-aged · 35–55',
        value: 'MAE 0.24',
        detail: 'R² 0.97',
      },
      {
        label: 'Older adults · 55+',
        value: 'MAE 0.15',
        detail: 'R² 1.00',
      },
    ],
    images: [
      {
        src: '/images/mindease-age-based-results.png',
        alt: 'MindEase reported model metrics for ages 35–55 and 55+, with participant counts by age group and gender.',
        caption: 'Reported age-group metrics and participant distribution.',
      },
      {
        src: '/images/mindease-model-performance.png',
        alt: 'MindEase model results showing coping-feature correlations and accuracy across sample sizes for four models.',
        caption: 'Feature correlations and model accuracy across sample sizes.',
      },
    ],
    tags: ['Python', 'Scikit-learn', 'KNN', 'XGBoost', 'Random Forest', 'Linear Regression'],
    tech: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'Scikit-learn', icon: 'devicon-scikitlearn-plain colored' },
      { name: 'KNN' },
      { name: 'XGBoost' },
      { name: 'Random Forest' },
      { name: 'Linear Regression' },
    ],
    live: null,
    github: 'https://github.com/SALAUDDIN06',
  },
]

export default projects
