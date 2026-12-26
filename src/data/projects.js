export const BUDGETWISE_REPO_URL = 'https://github.com/AniketSawant9922/BudgetWise';

// Structured as an array so additional projects can be added cleanly.
export const projects = [
  {
    id: 'budgetwise',
    status: 'Featured Project • Infosys Springboard Internship 6.0 (Batch B3)',
    period: 'Sep 15 – Nov 25, 2025',
    context: 'Infosys Springboard Virtual Internship 6.0 (Batch B3)',
    title: 'BudgetWise: AI-Driven Expense Tracker and Budget Advisor',
    shortDescription:
      'Full-stack expense tracking and budget advisory web application built independently during the Infosys Springboard Virtual Internship 6.0 (Batch B3) under mentorship. Combines a React, Tailwind CSS, and Recharts analytics dashboard with a Java and Spring Boot backend.',
    overview:
      'BudgetWise is a full-stack web application built independently during the Infosys Springboard Virtual Internship 6.0 (Batch B3) under mentorship. It provides a dashboard for monitoring total income, total expenses, and net balance alongside category-wise spending and monthly trend charts, a recent transactions table, and AI-assisted next-month expense prediction and budgeting help.',
    technologies: ['React', 'Tailwind CSS', 'Java', 'Spring Boot', 'Recharts'],
    features: [
      'Dashboard with Total Income, Total Expenses, and Net Balance summary cards',
      'Recent Transactions table with income/expense type, category, amount, and description',
      'Category-wise Spending pie chart and Monthly Income vs Expenses bar chart',
      'AI next-month expense prediction card based on historical spending patterns',
      'Interactive "AI Help" button for budgeting assistance',
      'Sidebar navigation: Dashboard, Transactions, Budgets, Goals, Analytics, Forum, Reports',
    ],
    architecture: {
      frontend: ['React', 'Tailwind CSS', 'Recharts'],
      backend: ['Java', 'Spring Boot'],
      // TODO: Fill in REST API endpoints, database technology, and live deployment URL when documented.
      todo: 'TODO: Add REST API documentation, database details, and deployment link.',
    },
    coverImage: {
      label: 'Analytics Charts',
      webp: '/projects/budgetwise/screenshot-2.webp',
      png: '/projects/budgetwise/screenshot-2.png',
      width: 1540,
      height: 724,
      alt: 'BudgetWise analytics with a category-wise spending pie chart and a monthly income versus expenses bar chart',
    },
    screenshots: [
      {
        id: 'screenshot-1',
        label: 'Dashboard Summary',
        webp: '/projects/budgetwise/screenshot-1.webp',
        png: '/projects/budgetwise/screenshot-1.png',
        width: 1540,
        height: 362,
        alt: 'BudgetWise dashboard showing total income 50,000, total expenses 14,300 and net balance 35,700 rupees',
      },
      {
        id: 'screenshot-2',
        label: 'Spending & Monthly Analytics',
        webp: '/projects/budgetwise/screenshot-2.webp',
        png: '/projects/budgetwise/screenshot-2.png',
        width: 1540,
        height: 724,
        alt: 'BudgetWise analytics with a category-wise spending pie chart and a monthly income versus expenses bar chart',
      },
      {
        id: 'screenshot-3',
        label: 'Recent Transactions',
        webp: '/projects/budgetwise/screenshot-3.webp',
        png: '/projects/budgetwise/screenshot-3.png',
        width: 1525,
        height: 747,
        alt: 'BudgetWise recent transactions table with income and expense entries',
      },
    ],
    demoVideo: {
      src: '/projects/budgetwise/demo.mp4',
      poster: '/projects/budgetwise/screenshot-2.png',
      width: 1540,
      height: 724,
    },
    repoUrl: BUDGETWISE_REPO_URL,
    // TODO: Add liveDemoUrl if hosted publicly
    liveDemoUrl: '',
  },
];
