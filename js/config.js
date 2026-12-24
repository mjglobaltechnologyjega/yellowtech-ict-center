/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER — Central Configuration
   ---------------------------------------------------------------
   HOW TO ACTIVATE LIVE CLOUD DATABASE (works on every device):
   1. Create a free Firebase project at https://console.firebase.google.com
   2. Enable Authentication (Email/Password + Google) & Cloud Firestore
   3. Project Settings → Your apps → Web app → Copy firebaseConfig below
   4. Paste your values here (replace YOUR_* placeholders)
   5. Deploy firestore.rules & storage.rules from this repo!
   NOTE: Firebase web config is PUBLIC by design — security is enforced
   by firestore.rules, NEVER by hiding this file.
   ═══════════════════════════════════════════════════════════════ */
window.YELLOWTECH_CONFIG = {
  brand: {
    name: 'YELLOWTECH & ICT CENTER',
    shortName: 'Yellowtech ICT',
    tagline: 'ICT Training, Software, AI & Digital Services',
    address: 'Ginga Plaza, Sabongari, Jega, Kebbi State, Nigeria',
    phone: '+234 816 045 2233',
    whatsappNumber: '2348160452233',
    email: 'mjglobaltechnology1@gmail.com',
    managerEmail: 'youngyellowjega@gmail.com',
    linkedin: 'https://linkedin.com/in/mjglobaltech',
    ceo: 'Dr. Mudassir Nasir',
    ceoRole: 'Founder, CEO & Owner',
    manager: 'Ibrahim Nasir',
    managerRole: 'Manager, Lead Instructor & Operations Head',
    year: new Date().getFullYear()
  },

  payment: {
    bankName: 'Update Bank Name in js/config.js',
    accountName: 'YELLOWTECH & ICT CENTER',
    accountNumber: '0000000000',
    note: 'After transferring your course fee, send your receipt on WhatsApp or enter your payment reference during enrollment.'
  },

  /* Optional EmailJS notifications */
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
  },

  /* Replace these placeholders with your real Firebase project config */
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT.firebasestorage.app',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  },

  courses: [
    {
      id: 'basic-computer',
      name: 'Basic Computer Literacy',
      duration: '4 Weeks',
      level: 'Beginner',
      fee: '₦25,000',
      icon: '💻',
      summary: 'Computer fundamentals, Microsoft Office (Word, Excel, PowerPoint), internet skills, typing, and email communication.',
      modules: ['Computer Hardware & OS Basics', 'Microsoft Word & Document Formatting', 'Microsoft Excel Essentials', 'PowerPoint, Internet & Email']
    },
    {
      id: 'web-development',
      name: 'Web Development',
      duration: '12 Weeks',
      level: 'Beginner – Intermediate',
      fee: '₦60,000',
      icon: '🌐',
      summary: 'Build responsive modern websites with HTML5, CSS3, JavaScript, GitHub, and live deployment.',
      modules: ['HTML5 Semantic Structure', 'CSS3, Flexbox, Grid & Responsive Design', 'JavaScript DOM & Interactivity', 'Git, GitHub Pages & Final Project']
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity Essentials',
      duration: '8 Weeks',
      level: 'Intermediate',
      fee: '₦55,000',
      icon: '🛡️',
      summary: 'Understand cyber threats, ethical hacking fundamentals, OWASP security basics, Linux, and system hardening.',
      modules: ['Information Security Fundamentals', 'Linux & Networking Basics', 'Web Security & OWASP Top 10', 'Ethical Assessment & Best Practices']
    },
    {
      id: 'software-dev',
      name: 'Advanced Software Development',
      duration: '16 Weeks',
      level: 'Intermediate – Advanced',
      fee: '₦80,000',
      icon: '⚙️',
      summary: 'Python, Django, REST APIs, databases, Git workflows, and deploying production software.',
      modules: ['Python Core & OOP', 'Databases & SQL Modeling', 'Django Web Apps & APIs', 'Testing, Docker & Deployment']
    },
    {
      id: 'it-consultancy',
      name: 'IT Consultancy & Support',
      duration: '6 Weeks',
      level: 'All Levels',
      fee: '₦35,000',
      icon: '🔧',
      summary: 'Hardware troubleshooting, Windows/Linux administration, networking setup, and client support skills.',
      modules: ['PC Assembly & Diagnostics', 'Operating Systems & Recovery', 'LAN/Wi-Fi Setup & Maintenance', 'Client Support & Documentation']
    },
    {
      id: 'mobile-app',
      name: 'Mobile App Development',
      duration: '14 Weeks',
      level: 'Intermediate',
      fee: '₦75,000',
      icon: '📱',
      summary: 'Build cross-platform Android and iOS apps with modern UI, API integration, and store readiness.',
      modules: ['Mobile UI/UX Principles', 'Cross-Platform Components & State', 'REST APIs & Firebase Integration', 'Build, Testing & App Release']
    },
    {
      id: 'ai-prompt',
      name: 'AI & Prompt Engineering',
      duration: '8 Weeks',
      level: 'All Levels',
      fee: '₦50,000',
      icon: '🤖',
      summary: 'Master modern AI tools, structured prompt engineering, automation workflows, and AI-assisted coding.',
      modules: ['AI Foundations & Modern LLMs', 'Structured Prompt Engineering', 'AI for Productivity & Business', 'Building AI-Assisted Projects']
    }
  ]
};

window.isFirebaseConfigured = function () {
  const cfg = window.YELLOWTECH_CONFIG && window.YELLOWTECH_CONFIG.firebase;
  return Boolean(cfg && cfg.apiKey && !String(cfg.apiKey).startsWith('YOUR_') && cfg.projectId && !String(cfg.projectId).startsWith('YOUR_'));
};
