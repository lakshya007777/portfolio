export type Category = 'Web' | 'Apps' | 'Games' | 'AI'
export type Project = {
  title: string
  category: Category[]
  image: string
  repo: string
  demo?: string
  description: string
  stack: string[]
  challenge: string
  solution: string
}

export const site = {
  displayName: 'Lakshya Kumar Singh',
  email: '',
  linkedin: 'https://www.linkedin.com/in/lakshya-singh-3509a4381/',
  resumeUrl: '',
  github: 'https://github.com/lakshya007777',
  nav: [
    ['home', 'Home'], ['works', 'Work'], ['about', 'About'],
    ['achievements', 'Experience'], ['github', 'GitHub'],
  ],
  skills: [
    ['Frontend', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    ['Design', 'Figma', 'UI/UX', 'Prototyping', 'Design systems', '3D design'],
    ['Programming', 'C', 'C++', 'Python'],
  ],
  milestones: [
    ['Oct 2025', 'Sharing my work on GitHub', 'I joined GitHub and published an early portfolio project. It gave me a place to share my experiments with web design.', 'samarth-portfolio-of-mine'],
    ['Apr 2026', 'Fairness Audit', 'I published a Python project for examining differences in how machine learning models treat groups of people.', 'FairnessAudit'],
    ['May 2026', 'Two takes on frontend design', 'I worked on a streaming landing page and a stopwatch with live weather. Each gave me a different challenge in responsive layout and typography.', 'StopWatch'],
    ['Jun 2026', 'Bumble bEEs', 'I turned my aim practice into a browser game with timed rounds, a survival mode and accuracy tracking.', 'Bumble-bees-game'],
    ['Jun 2026', 'Deadline Guardian AI', 'I brought task priorities, time estimates and subtasks into a single React dashboard.', 'Deadline-guardian'],
    ['Jul 2026', 'My developer portfolio', 'I built this site in React and TypeScript. The project filters, saved theme and live GitHub calendar bring my work together in one place.', 'portfolio'],
  ],
  achievements: [['25+', 'Hackathons'], ['30+', 'Projects completed'], ['3+', 'Years of experience']],
}

export const projects: Project[] = [
  {
    title: 'Deadline Guardian AI',
    category: ['Apps', 'AI', 'Web'],
    image: '/deadline.webp',
    repo: 'Deadline-guardian',
    demo: 'https://deadline-guardian-iota.vercel.app',
    description: 'A task planner that helps you decide what to work on next.',
    stack: ['React', 'JavaScript', 'CSS'],
    challenge: 'A deadline tells you when work is due. It leaves you to figure out how to fit a long assignment around smaller tasks.',
    solution: 'The dashboard puts time remaining, priority and effort estimates together. You can split an assignment into subtasks and track progress as you go.',
  },
  {
    title: 'Fairness Audit',
    category: ['AI'],
    image: '/fairness.webp',
    repo: 'FairnessAudit',
    description: 'A toolkit for finding bias in machine learning predictions.',
    stack: ['Python', 'Machine learning', 'Data visualization'],
    challenge: 'An accurate model can still make more mistakes for one group than another. A single score can hide that difference.',
    solution: 'The audit compares fairness metrics across groups and visualizes disparities. Teams can export the results for closer review.',
  },
  {
    title: 'Bumble bEEs',
    category: ['Games', 'Web'],
    image: '/bees.webp',
    repo: 'Bumble-bees-game',
    demo: 'https://bumble-bees-game.vercel.app',
    description: 'A 2D browser game that puts your aim and reaction time to the test.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    challenge: 'I wanted a quick way to practice my aim and see whether I was actually getting more accurate.',
    solution: 'Choose a 60-second round or try to survive with three lives. Three difficulty levels change the challenge, and the results show hits, shots and accuracy.',
  },
  {
    title: 'Weather Stopwatch',
    category: ['Apps', 'Web'],
    image: '/stopwatch.webp',
    repo: 'StopWatch',
    demo: 'https://stop-watch-sage-xi.vercel.app',
    description: 'A stopwatch for outdoor runs with local weather at a glance.',
    stack: ['JavaScript', 'CSS', 'Weather API'],
    challenge: 'Before a run, I wanted to check the weather and start a timer without switching between apps.',
    solution: 'I kept the timer and its three controls in the center and moved the weather into a small corner widget. Fixed-width digits keep the display steady as it counts.',
  },
  {
    title: 'Netflix Clone',
    category: ['Web'],
    image: '/netflix.webp',
    repo: 'Netflix-Clone',
    description: 'A responsive recreation of the Netflix landing page.',
    stack: ['HTML', 'CSS', 'Responsive design'],
    challenge: 'A busy image behind a headline can make the text hard to read, especially on small screens.',
    solution: 'I used a dark overlay, centered type and a high-contrast signup button to keep the main action visible over the artwork.',
  },
]
