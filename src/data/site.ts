export type Category = 'Web' | 'Apps' | 'Games' | 'AI'
export type Project = {
  slug: string
  title: string
  category: Category[]
  image: string
  repo: string
  demo?: string
  description: string
  stack: string[]
  challenge: string
  solution: string
  insight: string
  implementation: string
}

export const site = {
  url: 'https://www.lakshyasingh.dev/',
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
    slug: 'deadline-guardian-ai',
    title: 'Deadline Guardian AI',
    category: ['Apps', 'AI', 'Web'],
    image: '/deadline.webp',
    repo: 'Deadline-guardian',
    demo: 'https://deadline-guardian-iota.vercel.app',
    description: 'A React task planner that puts deadlines, priorities and effort estimates in one dashboard.',
    stack: ['React', 'JavaScript', 'CSS'],
    challenge: 'A deadline tells you when work is due. It leaves you to figure out how to fit a long assignment around smaller tasks.',
    solution: 'The dashboard puts time remaining, priority and effort estimates together. You can split an assignment into subtasks and track progress as you go.',
    insight: 'Why show only five upcoming tasks?',
    implementation: 'I filter out completed tasks before sorting the rest by deadline. The dashboard then shows the first five. When you finish a task, the next one moves into view. Keeping priority and effort visible alongside that list helps you spot a large project that needs an early start even when a quick errand is due first.',
  },
  {
    slug: 'fairness-audit',
    title: 'Fairness Audit',
    category: ['AI'],
    image: '/fairness.webp',
    repo: 'FairnessAudit',
    description: 'A Python toolkit for comparing model predictions across demographic groups and investigating potential bias.',
    stack: ['Python', 'FastAPI', 'Machine learning'],
    challenge: 'An accurate model can still make more mistakes for one group than another. A single score can hide that difference.',
    solution: 'The audit compares fairness metrics across groups and visualizes disparities. Teams can export the results for closer review.',
    insight: 'What can an overall accuracy score hide?',
    implementation: 'Imagine a model that gets 90 out of 100 decisions right. All ten errors could affect the same group. I built a FastAPI workflow that accepts an uploaded dataset or a sample, computes metrics by group and exposes a separate explanation step. The comparison gives a reviewer a specific pattern to investigate before drawing conclusions.',
  },
  {
    slug: 'bumble-bees',
    title: 'Bumble bEEs',
    category: ['Games', 'Web'],
    image: '/bees.webp',
    repo: 'Bumble-bees-game',
    demo: 'https://bumble-bees-game.vercel.app',
    description: 'A JavaScript browser game for practicing aim with timed rounds, survival mode and accuracy tracking.',
    stack: ['JavaScript', 'Canvas', 'CSS'],
    challenge: 'I wanted a quick way to practice my aim and see whether I was actually getting more accurate.',
    solution: 'Choose a 60-second round or try to survive with three lives. Three difficulty levels change the challenge, and the results show hits, shots and accuracy.',
    insight: 'How do you hit a moving bee?',
    implementation: 'I draw the targets twice. Players see the artwork on the main canvas. A second, hidden canvas gives each target a color. When someone taps or clicks, I read the pixel at that position and match its color to a target. This lets the game identify the visible target even when several overlap.',
  },
  {
    slug: 'weather-stopwatch',
    title: 'Weather Stopwatch',
    category: ['Apps', 'Web'],
    image: '/stopwatch.webp',
    repo: 'StopWatch',
    demo: 'https://stop-watch-sage-xi.vercel.app',
    description: 'A browser stopwatch for outdoor runs that shows current local weather using Open-Meteo.',
    stack: ['JavaScript', 'CSS', 'Open-Meteo'],
    challenge: 'Before a run, I wanted to check the weather and start a timer without switching between apps.',
    solution: 'I kept the timer and its three controls in the center and moved the weather into a small corner widget. Fixed-width digits keep the display steady as it counts.',
    insight: 'How does the timer handle a slow screen update?',
    implementation: 'A browser can delay an interval while it does other work. I calculate elapsed time from the difference between timestamps on each update. That way a late redraw catches up on the next tick. The weather widget separately requests current conditions from Open-Meteo using coordinates from the browser.',
  },
  {
    slug: 'netflix-landing-page',
    title: 'Netflix Clone',
    category: ['Web'],
    image: '/netflix.webp',
    repo: 'Netflix-Clone',
    description: 'An independent HTML and CSS study of typography, contrast and layout on the Netflix India landing page.',
    stack: ['HTML', 'CSS', 'UI design'],
    challenge: 'A busy image behind a headline can make the text hard to read, especially on small screens.',
    solution: 'I used a dark overlay, centered type and a high-contrast signup button to keep the main action visible over the artwork.',
    insight: 'How do you dim just the artwork?',
    implementation: 'Applying opacity to the entire hero would also fade its text. I positioned a translucent black layer over the background image and placed the navigation and copy above it. This keeps the white lettering and red controls clear. The project is a frontend exercise and has no affiliation with Netflix.',
  },
]
