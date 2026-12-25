/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER — Central Configuration
   Second Branch: MJ GLOBAL TECHNOLOGY, JEGA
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
    branchName: 'MJ GLOBAL TECHNOLOGY, JEGA',
    branchLabel: 'Second Branch: MJ GLOBAL TECHNOLOGY, JEGA',
    tagline: 'Physical ICT Training, SIWES Placement, Software, AI & Digital Services',
    address: 'Ginga Plaza, Sabongari, Jega, Kebbi State, Nigeria',
    phone: '+234 816 045 2233',
    whatsappNumber: '2348160452233',
    email: 'mjglobaltechnology1@gmail.com',
    managerEmail: 'youngyellowjega@gmail.com',
    linkedin: 'https://linkedin.com/in/mjglobaltech',
    ceo: 'Dr. Mudassir Nasir',
    ceoPhone: '08032915882',
    ceoPhoneIntl: '+234 803 291 5882',
    ceoWhatsapp: '2348032915882',
    ceoRole: 'Founder, CEO & Owner — YELLOWTECH & ICT CENTER',
    manager: 'Ibrahim Nasir',
    managerRole: 'Manager & Lead Instructor (Yellowtech) · CEO, MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)',
    trainingMode: 'Physical / On-Site Only (Ginga Plaza, Sabongari, Jega)',
    year: new Date().getFullYear()
  },

  payment: {
    bankName: 'OPAY',
    accountName: 'MJ GLOBAL TECHNOLOGY, JEGA',
    accountNumber: '8032744666',
    siwesFee: 10000,
    siwesFeeFormatted: '₦10,000',
    refundPolicy: 'All SIWES fees (₦10,000) and Training fees are strictly NON-REFUNDABLE once paid.',
    note: 'Transfer your fee to the official OPAY account above, then enter your transfer reference during enrollment or on your Pending Approval page. Training and SIWES are conducted physically on-site.'
  },

  siwesProcedure: [
    { key: 'registered', label: 'Complete Online SIWES Registration & Reference ID' },
    { key: 'paid', label: 'Pay ₦10,000 SIWES Fee (Non-Refundable) & Get Payment Verified' },
    { key: 'profile', label: 'Upload Passport Photo, Personal Data, Next of Kin & Referee Details' },
    { key: 'accepted', label: 'Admin Approval & Download Official SIWES Acceptance Letter (PDF)' },
    { key: 'introLetter', label: 'Submit Institution Introductory Letter & SIWES Logbook Physically' },
    { key: 'attendance', label: 'Complete Required Physical Attendance & Daily Logbook Entries' },
    { key: 'project', label: 'Complete Assigned Practical ICT Project & Supervisor Evaluation' },
    { key: 'clearance', label: 'Final Logbook Stamping, Signing & SIWES Completion Clearance' }
  ],

  /* Optional EmailJS notifications */
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
  },

  /* Live Firebase Web App config — security is enforced by firestore.rules */
  firebase: {
    apiKey: 'AIzaSyBG23AQf8O65iZ6Rsq2RlIp0giN8ZVdBrI',
    authDomain: 'yellowtech-ict-center.firebaseapp.com',
    projectId: 'yellowtech-ict-center',
    storageBucket: 'yellowtech-ict-center.firebasestorage.app',
    messagingSenderId: '400814135616',
    appId: '1:400814135616:web:a6ec4fd6acf73a6f3b82a5'
  },

  courses: [
    {
      id: 'basic-computer',
      name: 'Basic Computer Literacy',
      duration: '4 Weeks',
      level: 'Beginner',
      fee: '₦55,000',
      icon: '💻',
      summary: 'Computer fundamentals, Microsoft Office (Word, Excel, PowerPoint), internet skills, typing, and email communication.',
      modules: ['Computer Hardware & OS Basics', 'Microsoft Word & Document Formatting', 'Microsoft Excel Essentials', 'PowerPoint, Internet & Email']
    },
    {
      id: 'web-development',
      name: 'Web Development',
      duration: '12 Weeks',
      level: 'Beginner – Intermediate',
      fee: '₦85,000',
      icon: '🌐',
      summary: 'Build responsive modern websites with HTML5, CSS3, JavaScript, GitHub, and live deployment.',
      modules: ['HTML5 Semantic Structure', 'CSS3, Flexbox, Grid & Responsive Design', 'JavaScript DOM & Interactivity', 'Git, GitHub Pages & Final Project']
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity Essentials',
      duration: '8 Weeks',
      level: 'Intermediate',
      fee: '₦155,000',
      icon: '🛡️',
      summary: 'Understand cyber threats, ethical hacking fundamentals, OWASP security basics, Linux, and system hardening.',
      modules: ['Information Security Fundamentals', 'Linux & Networking Basics', 'Web Security & OWASP Top 10', 'Ethical Assessment & Best Practices']
    },
    {
      id: 'software-dev',
      name: 'Advanced Software Development',
      duration: '16 Weeks',
      level: 'Intermediate – Advanced',
      fee: '₦220,000',
      icon: '⚙️',
      summary: 'Python, Django, REST APIs, databases, Git workflows, and deploying production software.',
      modules: ['Python Core & OOP', 'Databases & SQL Modeling', 'Django Web Apps & APIs', 'Testing, Docker & Deployment']
    },
    {
      id: 'it-consultancy',
      name: 'IT Consultancy & Support',
      duration: '6 Weeks',
      level: 'All Levels',
      fee: '₦65,000',
      icon: '🔧',
      summary: 'Hardware troubleshooting, Windows/Linux administration, networking setup, and client support skills.',
      modules: ['PC Assembly & Diagnostics', 'Operating Systems & Recovery', 'LAN/Wi-Fi Setup & Maintenance', 'Client Support & Documentation']
    },
    {
      id: 'mobile-app',
      name: 'Mobile App Development',
      duration: '18 Weeks',
      level: 'Intermediate',
      fee: '₦125,000',
      icon: '📱',
      summary: 'Build cross-platform Android and iOS apps with modern UI, API integration, and store readiness.',
      modules: ['Mobile UI/UX Principles', 'Cross-Platform Components & State', 'REST APIs & Firebase Integration', 'Build, Testing & App Release']
    },
    {
      id: 'ai-prompt',
      name: 'AI & Prompt Engineering',
      duration: '8 Weeks',
      level: 'All Levels',
      fee: '₦65,000',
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
