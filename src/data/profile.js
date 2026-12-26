// Single source of truth for Aniket Sanjay Sawant's portfolio.
// Search for "TODO:" to fill in optional future assets or 2nd/3rd projects.

import { BUDGETWISE_REPO_URL, projects } from './projects';
import { CERTIFICATES_DRIVE_URL, certificates } from './certificates';

export { BUDGETWISE_REPO_URL, CERTIFICATES_DRIVE_URL };

export const EMAIL = 'aniketsawant9922@gmail.com';
export const GITHUB_URL = 'https://github.com/AniketSawant9922';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/aniket-sawant-2263a6327/';
export const RESUME_URL = '/Aniket_Sawant_Resume.pdf';
export const RESUME_FILE_NAME = 'Aniket_Sawant_Resume.pdf';

export const profileData = {
  personal: {
    firstName: 'Aniket Sanjay',
    lastName: 'Sawant',
    fullName: 'Aniket Sanjay Sawant',
    signature: 'Aniket Sawant',
    role: 'Java Developer | Software Developer | Frontend & Web Developer',
    heroHeadline: 'Building practical Java, Frontend & Web applications — Open to Internships.',
    tagline:
      'Third-year (TE) Electronics and Telecommunication Engineering student at Siddhant College of Engineering, SPPU, Pune (CGPA 8.56/10, 2024–2028), with a strong foundation in Java, OOP, DSA, SQL, HTML, CSS, JavaScript, and Git.',
    availability: 'Open to Summer / Winter Internships',
    heroTag: 'Open to Internships',
    location: 'Pune, Maharashtra, India',
    email: EMAIL,
    college: 'Siddhant College of Engineering, Savitribai Phule Pune University (SPPU)',
    degreeShort: 'BE ENTC (2024–2028)',
    cgpa: '8.56 / 10',
    profileImage: '/images/profile.jpg',
    profileWebp: '',
    // TODO: Place your resume PDF at public/Aniket_Sawant_Resume.pdf
    resumeUrl: RESUME_URL,
    resumeFileName: RESUME_FILE_NAME,
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: GITHUB_URL,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: LINKEDIN_URL,
      external: true,
    },
    {
      id: 'email',
      label: 'Email',
      url: `mailto:${EMAIL}`,
      external: false,
    },
  ],

  // Optional DSA / coding profiles (LeetCode, GeeksforGeeks, HackerRank).
  codingProfiles: [
    {
      id: 'leetcode',
      label: 'LeetCode',
      // TODO: Add your LeetCode profile URL when ready
      url: '',
    },
    {
      id: 'gfg',
      label: 'GeeksforGeeks',
      // TODO: Add your GeeksforGeeks profile URL when ready
      url: '',
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      // TODO: Add your HackerRank profile URL when ready
      url: '',
    },
  ],

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  heroBadges: [
    { id: 'java', label: 'Java', positionClass: 'top-3 right-0 sm:right-0', delay: 0 },
    { id: 'html', label: 'HTML5', positionClass: 'top-20 left-0 sm:-left-4', delay: 0.4 },
    { id: 'css', label: 'CSS3', positionClass: 'top-1/2 right-0 sm:-right-5', delay: 0.8 },
    { id: 'javascript', label: 'JavaScript', positionClass: 'bottom-24 left-0 sm:-left-6', delay: 1.2 },
    { id: 'sql', label: 'SQL', positionClass: 'bottom-8 right-1 sm:right-2', delay: 1.6 },
    { id: 'git', label: 'Git', positionClass: 'bottom-10 left-1 sm:bottom-11 sm:-left-2', delay: 2.0 },
  ],

  about: {
    eyebrow: 'ABOUT ME',
    heading: 'Third-Year Engineering Student Focused on Java, Software & Frontend Web Development',
    paragraphs: [
      'I am a third-year (TE) Electronics and Telecommunication Engineering student at Siddhant College of Engineering, Savitribai Phule Pune University (SPPU), Pune, with a CGPA of 8.56 / 10 (2024–2028).',
      'I have a strong foundation in Java, Object-Oriented Programming (OOP), Data Structures and Algorithms (DSA), SQL, HTML, CSS, JavaScript, and Git. During the Infosys Springboard Virtual Internship 6.0 (Batch B3), I built BudgetWise, a full-stack web application with a Java Spring Boot backend and a React frontend.',
    ],
    stats: [
      { value: '8.56', suffix: '/10', label: 'BE ENTC CGPA (SPPU)' },
      { value: '2024', suffix: '–2028', label: 'BE ENTC Batch' },
      { value: 'Infosys', suffix: '', label: 'Springboard Intern' },
      { value: 'Java • SQL', suffix: '', label: 'OOP, DSA & Web' },
    ],
    infoRows: [
      { label: 'Name', value: 'Aniket Sanjay Sawant', key: 'name' },
      { label: 'Email', value: EMAIL, key: 'email', isEmail: true },
      { label: 'Location', value: 'Pune, Maharashtra, India', key: 'location' },
      { label: 'College', value: 'Siddhant College of Engineering, SPPU, Pune', key: 'college' },
      { label: 'Availability', value: 'Open to Summer / Winter Internships', key: 'availability' },
    ],
  },

  skills: {
    categories: [
      {
        title: 'Programming & Core Concepts',
        items: [
          { id: 'java', name: 'Java', detail: 'Core Java & Application Development' },
          { id: 'oop', name: 'OOP', detail: 'Object-Oriented Programming & Design' },
          { id: 'dsa', name: 'DSA', detail: 'Data Structures & Algorithms' },
        ],
      },
      {
        title: 'Web Technologies & Database',
        items: [
          { id: 'html', name: 'HTML', detail: 'HTML5 & Semantic Structure' },
          { id: 'css', name: 'CSS', detail: 'CSS3 & Responsive Web Design' },
          { id: 'javascript', name: 'JavaScript', detail: 'Web Scripting & Interactivity' },
          { id: 'sql', name: 'SQL', detail: 'Structured Query Language' },
        ],
      },
      {
        title: 'Tools & Engineering Fundamentals',
        items: [
          { id: 'git', name: 'Git', detail: 'Version Control' },
          { id: 'sdlc', name: 'SDLC & Debugging', detail: 'Testing & Reliable Behavior' },
        ],
      },
    ],
  },

  projects,

  experience: [
    {
      id: 'infosys-springboard',
      role: 'Virtual Intern – Internship 6.0 (Batch B3)',
      organization: 'Infosys Springboard',
      period: 'Sep 15 – Nov 25, 2025',
      stackFocus: 'Java Technology Stack',
      highlights: [
        {
          text: 'Completed a virtual internship focused on the Java Technology Stack and software development fundamentals.',
        },
        {
          text: 'Built the BudgetWise: AI-Driven Expense Tracker and Budget Advisor full-stack web application with a Java Spring Boot backend and a React frontend.',
          linkLabel: 'Source code',
          linkUrl: BUDGETWISE_REPO_URL,
        },
        {
          text: 'Collaborated remotely with mentors and peers and completed project milestones on schedule.',
        },
      ],
    },
  ],

  education: [
    {
      id: 'be-entc',
      degree: 'BE – Electronics and Telecommunication Engineering (ENTC)',
      institution: 'Siddhant College of Engineering, Savitribai Phule Pune University (SPPU), Pune, India',
      period: '2024 – 2028',
      scoreLabel: 'CGPA: 8.56 / 10',
      current: true,
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Jr. College of Science, Commerce, Arts and Vocational, Rahimatpur',
      period: '2024',
      scoreLabel: '64.83%',
      current: false,
    },
    {
      id: 'ssc',
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Vasantdada Patil Vidyalaya, Rahimatpur',
      period: '2022',
      scoreLabel: '88.60%',
      current: false,
    },
  ],

  certifications: certificates,

  contact: {
    eyebrow: 'GET IN TOUCH',
    heading: "Let's Connect for Internships",
    description:
      'Open to Summer / Winter internships as a Java Developer, Software Developer, Frontend Developer, or Web Developer Intern. Reach out via the contact form, email, GitHub, or LinkedIn.',
    lookingFor: {
      title: "What I'm Looking For",
      roles: 'Java Developer / Software Developer / Frontend & Web Developer Intern',
      location: 'Pune, Maharashtra (On-site / Hybrid) or Remote',
      availability: 'Open to Summer / Winter Internships',
    },
    // Free FormSubmit AJAX endpoint (sends submissions to aniketsawant9922@gmail.com after one-time inbox activation)
    formEndpoint: `https://formsubmit.co/ajax/${EMAIL}`,
  },
};
