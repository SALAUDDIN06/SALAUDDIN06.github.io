const projects = [
  {
    id: 1,
    title: 'XMS AI UI — LLM-Powered Telemetry Analysis',
    description: 'Natural-language network telemetry analysis with LangChain, RAG, safe SQL queries, visualizations, and reports.',
    fullDescription:
      'Built during my Software Engineer internship at Fuzzy Labs. Developed a Python and Flask application using LangChain, LLM workflows, retrieval-augmented generation (RAG), and tool calling to query network telemetry in natural language. Added read-only SQL controls, PostgreSQL and TimescaleDB storage, REST APIs, Server-Sent Events, authentication, role-based access control, audit logging, charting, and automated reports.',
    image: '/images/project3.jpg',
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
    title: 'YOLO11 — Fruit Ripeness Classification',
    description: 'Lightweight YOLO11 image classifier that categorises fruits into Unripe, Ripe and Reject with high precision and fast inference.',
    fullDescription:
      'Built a YOLO11-based image classification model to detect fruit ripeness across three categories: Unripe, Ripe and Reject. Prepared and augmented image datasets, trained the model from scratch, and evaluated performance using Precision, Recall, F1-score and inference speed benchmarks. Optimised for lightweight deployment without sacrificing accuracy.',
    image: '/images/yolo11-fruit-ripeness.png',
    showPreview: true,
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
    title: 'MindEase — ML Prediction Pipeline',
    description: 'Prediction pipeline trained on 15,000+ mental-health samples; KNN reached 99.82% accuracy on the evaluated dataset.',
    fullDescription:
      'Developed an end-to-end machine learning pipeline using 15,000+ mental-health data samples. Applied preprocessing, data validation, and feature engineering, then trained and compared KNN, Random Forest, and XGBoost models. KNN achieved up to 99.82% accuracy on the evaluated dataset.',
    image: '/images/project1.jpg',
    tags: ['Python', 'Scikit-learn', 'XGBoost'],
    tech: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'Scikit-learn', icon: 'devicon-scikitlearn-plain colored' },
      { name: 'XGBoost', icon: 'devicon-python-plain colored' },
    ],
    live: null,
    github: 'https://github.com/SALAUDDIN06',
  },
]

export default projects
