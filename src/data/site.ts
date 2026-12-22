export type Category = 'Web' | 'Apps' | 'Games' | 'AI'
type Evidence = { commit: string; lines: string; label: string; summary: string }
type RepositoryProject = { repo: string; source: string; created: string; demo?: string; evidence?: Evidence }
export type Project = {
  slug: string
  title: string
  category: Category[]
  image: string
  alt: string
  height: number
  caseUpdated?: string
  contribution?: { text: string; url: string }
  architecture: string
  privacy: string
  next: string
  description: string
  stack: string[]
  challenge: string
  solution: string
  insight: string
  implementation: string
} & (
  | RepositoryProject
  | { repo?: never; source?: never; created?: never; demo: string; evidence?: never }
)

const hometown = { city: 'Madhubani', state: 'Bihar' }
const handle = 'lakshya007777'
const givenName = 'Lakshya'
const additionalName = 'Kumar'
const familyName = 'Singh'
export const site = {
  url: 'https://www.lakshyasingh.dev/',
  givenName, additionalName, familyName,
  displayName: [givenName, additionalName, familyName].join(' '),
  alternateName: [givenName, familyName].join(' '),
  role: 'Web Developer and UI Designer',
  hometown: hometown.city + ', ' + hometown.state,
  home: hometown,
  education: {
    year: 'second',
    degree: 'B.Tech',
    program: 'Computer Science and Business Systems',
    abbreviation: 'CSBS',
    college: 'Techno Main Salt Lake',
    collegeUrl: 'https://www.ticollege.ac.in/tmsl/',
    programUrl: 'https://www.ticollege.ac.in/cs-business-system.php',
    area: 'Salt Lake Sector V',
    city: 'Kolkata',
  },
  email: '',
  linkedin: 'https://www.linkedin.com/in/lakshya-singh-3509a4381',
  participationPost: 'https://www.linkedin.com/posts/lakshya-singh-3509a4381_hackathon-ai-codingninjas-activity-7490999915301580800-CUFv',
  resumeUrl: '/lakshya-kumar-singh-resume.pdf',
  handle,
  github: 'https://github.com/' + handle,
  instagram: 'https://www.instagram.com/' + handle + '/',
  pages: [
    ['About', '/about/'], ['Projects', '/projects/'], ['Skills', '/skills/'],
    ['Experience', '/experience/'], ['Achievements', '/achievements/'], ['Blog', '/blog/'],
    ['Résumé', '/resume/'], ['Contact', '/contact/'],
  ],
  nav: [
    ['home', 'Home'], ['works', 'Work'], ['about', 'About'],
    ['github', 'GitHub'], ['services', 'Skills'], ['achievements', 'Experience'],
  ],
  skills: [
    ['Frontend', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    ['Design', 'Figma', 'UI/UX', 'Prototyping', 'Design systems', '3D design'],
    ['Programming', 'C', 'C++', 'Python'],
  ],
  milestones: [
    ['Oct 2025', 'Sharing my work on GitHub', 'I published an early portfolio project on GitHub. It gave me a place to share my experiments with web design.', 'samarth-portfolio-of-mine'],
    ['Apr 2026', 'Fairness Audit', 'I contributed to a team project that compares model predictions across groups. I wrote the introduction for our GitHub README.', 'FairnessAudit'],
    ['May 2026', 'Two takes on frontend design', 'I worked on a streaming landing page and a stopwatch with live weather. Each gave me a different challenge in responsive layout and typography.', 'StopWatch'],
    ['Jun 2026', 'Bumble bEEs', 'I turned my aim practice into a browser game with timed rounds, a survival mode and accuracy tracking.', 'Bumble-bees-game'],
    ['Jun 2026', 'Deadline Guardian AI', 'I brought task priorities, time estimates and subtasks into a single React dashboard.', 'Deadline-guardian'],
    ['Jul 2026', 'My developer portfolio', 'I built this site in React and TypeScript. The project filters, saved theme and live GitHub calendar bring my work together in one place.', 'portfolio'],
    ['Dec 2026', 'Making the portfolio readable without JavaScript', 'I added a build step that turns the homepage and five case studies into HTML. Each case study has its own URL and preview.', 'portfolio/commit/7accd41'],
  ],
}

const { year, degree, program, abbreviation, college, area, city } = site.education
export const course = `${degree} ${abbreviation}`
export const education = `${degree} in ${program} (${abbreviation}), ${year} year`
export const campus = `${college}, ${area}, ${city}`
export const educationLink = [`${college} · ${abbreviation} program`, site.education.programUrl]
export const educationIntro = `I’m in my ${year} year of a ${degree} in ${program} (${abbreviation}) at ${college}. My campus is in ${area}, ${city}.`
export const bio = `${site.alternateName} (${site.displayName}) is a web developer and UI designer from ${site.hometown}. He’s a ${year}-year ${course} student at ${college}, ${city}.`
export const professionalProfiles = [
  ['GitHub · @' + site.handle, site.github],
  ['LinkedIn · ' + site.alternateName, site.linkedin],
]
export const profiles = [...professionalProfiles, ['Instagram · @' + site.handle, site.instagram]]
export const profileUrls = profiles.map(([, url]) => url)
export const profileSummary = `${bio} He built Deadline Guardian AI and contributed to Fairness Audit on GitHub as @${site.handle}.`
export const projectPath = (project: Project) => '/projects/' + project.slug + '/'
export const repository = (project: Project) => project.repo ? site.github + '/' + project.repo : undefined
export function sourceLink(project: RepositoryProject) {
  const revision = project.evidence?.commit ?? 'main'
  const fragment = project.evidence ? '#' + project.evidence.lines : ''
  return `${site.github}/${project.repo}/blob/${revision}/${project.source}${fragment}`
}
export const demoLabel = (project: Project) => project.repo ? 'Live demo' : 'Visit website'

export const projects: Project[] = [
  {
    slug: 'deadline-guardian-ai',
    title: 'Deadline Guardian AI',
    category: ['Apps', 'AI', 'Web'],
    image: '/deadline.webp',
    alt: 'Deadline Guardian AI welcome screen with a sample project proposal deadline',
    height: 685,
    created: '2026-06-29',
    source: 'index.html',
    caseUpdated: '2026-12-22',
    evidence: {
      commit: '7756bbc8f540dc32af2ea0d1107615d2fddee1ec',
      lines: 'L841-L848',
      label: 'Dashboard logic on GitHub',
      summary: 'I built Deadline Guardian AI to plan assignments around other tasks. The React dashboard shows the five unfinished tasks due soonest. A student can then use priority and estimated effort to decide where to start.',
    },
    architecture: 'A React reducer handles changes to tasks and subtasks. The board and the dashboard read the same task list. The board groups tasks by status, while the dashboard derives a shorter list of upcoming work.',
    privacy: 'Use sample tasks in the demo. The prototype can store an API key in browser storage and send task details to an external AI service. Avoid entering credentials or private coursework.',
    next: 'Move AI requests behind a server endpoint and keep credentials out of the browser. Then test how the list handles tasks due at the same time.',
    repo: 'Deadline-guardian',
    demo: 'https://deadline-guardian-iota.vercel.app',
    description: 'A React task planner that puts deadlines, priorities and effort estimates in one dashboard.',
    stack: ['React', 'JavaScript', 'CSS'],
    challenge: 'A deadline tells you when work is due. It leaves you to figure out how to fit a long assignment around smaller tasks.',
    solution: 'The dashboard puts time remaining, priority and effort estimates together. You can split an assignment into subtasks and track progress as you go.',
    insight: 'Why show only five upcoming tasks?',
    implementation: 'In Deadline Guardian AI, I filter out completed tasks, sort the rest by deadline and take the first five. Try adding six tasks with different deadlines. Mark the earliest one as done and the sixth moves into view. Changing priority alone leaves the order unchanged. This makes it easy to check what is due next even when you choose to start a bigger assignment first.',
  },
  {
    slug: 'fairness-audit',
    title: 'Fairness Audit',
    category: ['AI'],
    image: '/fairness.webp',
    alt: 'Fairness Audit landing page with a preview of the analysis dashboard',
    height: 670,
    created: '2026-04-28',
    source: 'backend/app/api/routes.py',
    caseUpdated: '2026-12-22',
    contribution: {
      text: 'I worked on Fairness Audit with a team for the Build with AI Solution Challenge 2026. I wrote the README introduction explaining what the toolkit checks and added the project logo. The source link below opens my fork.',
      url: 'https://github.com/OneDev-Harsh/FairnessAudit/commit/7773d3c4aafc7adf25f847edd98f394d262c4f63',
    },
    evidence: {
      commit: '93543706eb6ff949a5314ed6dcffedcba1af04c8',
      lines: 'L97-L141',
      label: 'Analysis logic on GitHub',
      summary: 'I contributed to Fairness Audit, a team project that compares model predictions across groups. I wrote the introduction to our README. The Python API reports both the average fairness score and the highest severity it found, so a warning stays visible even when the average looks good.',
    },
    architecture: 'A Next.js interface calls a Python API built with FastAPI. Separate routes load data, run the analysis, explain predictions and generate reports. This lets someone inspect a disparity before deciding whether to look at individual features or export the findings.',
    privacy: 'Start with a sample dataset. An uploaded table can contain identifiers or sensitive group labels. Remove unnecessary columns, check permission to use the data and review the report before sharing it.',
    next: 'Show the number of records behind each comparison and flag small groups alongside their results. A large difference based on a handful of rows deserves a closer look.',
    repo: 'FairnessAudit',
    description: 'A Python toolkit for comparing model predictions across demographic groups and investigating potential bias.',
    stack: ['Python', 'FastAPI', 'Next.js', 'Machine learning'],
    challenge: 'An accurate model can still make more mistakes for one group than another. A single score can hide that difference.',
    solution: 'The audit compares fairness metrics across groups and visualizes disparities. Teams can export the results for closer review.',
    insight: 'Why show severity alongside an average?',
    implementation: 'Suppose two fairness checks score 90 and 50. Fairness Audit reports an average of 70. If either check flags a high severity issue, the overall severity stays high. Keeping those calculations separate helps a reviewer spot a problem that the average alone could hide.',
  },
  {
    slug: 'bumble-bees',
    title: 'Bumble bEEs',
    category: ['Games', 'Web'],
    image: '/bees.webp',
    alt: 'Bumble bEEs end-of-round results with score, hits and accuracy',
    height: 806,
    created: '2026-06-03',
    source: 'script.js',
    architecture: 'A JavaScript animation loop updates positions and redraws two canvases. A click reads a color from the hidden canvas to identify the target. The round summary divides hits by attempts to calculate accuracy.',
    privacy: 'The game keeps the player name and score history in local storage. Use a nickname on a shared device. Local scores can be edited, so they are only useful for personal practice.',
    next: 'Test hit detection across different pixel densities and add a keyboard-controlled practice mode.',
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
    alt: 'Weather Stopwatch with elapsed time, timer controls and local conditions',
    height: 684,
    created: '2026-05-25',
    source: 'script.js',
    architecture: 'Start, stop and reset share a start time and an elapsed duration. A separate weather function asks the browser for coordinates and requests current conditions from Open-Meteo. The stopwatch can run while the weather request is pending.',
    privacy: 'Location access is optional. When allowed, the app sends coordinates to Open-Meteo. If access is denied or unavailable, the weather panel uses London as its fallback location.',
    next: 'Label the fallback city directly in the weather panel and let runners choose a city without sharing coordinates.',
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
    slug: 'pushpraj-tripathi-portfolio',
    title: 'Pushpraj Tripathi’s Portfolio',
    category: ['Web'],
    image: '/pushpraj.webp',
    alt: 'Illustrated cover of Pushpraj Tripathi’s portfolio with GitHub activity and tech stack cards',
    height: 720,
    caseUpdated: '2026-12-22',
    demo: 'https://www.pushprajtripathi.dev/',
    description: 'I built a portfolio for Pushpraj Tripathi that brings his web and AI projects, GitHub activity and résumé together.',
    stack: ['UI design', 'Responsive web design', 'GitHub activity'],
    challenge: 'Someone looking at Pushpraj’s work might want to try a demo, read the code or just find his résumé. Each of those visits starts on the same page.',
    solution: 'I put the résumé in the header and gave each project a short description and technology labels. Visitors can open a demo or look at the source from the project card.',
    architecture: 'The site uses a single scrolling page. Section links take visitors to the biography, project gallery and tech stack. The GitHub calendar sits alongside the biography so the project gallery can focus on what Pushpraj built.',
    insight: 'How do you make a long list of tools easy to scan?',
    implementation: 'I paired each tool with its name and arranged the tools in two rows. A visitor can spot a familiar language quickly, then check the project cards to see how Pushpraj used it.',
    privacy: 'The portfolio links to public GitHub profiles and project demos. Each demo runs on its own site and handles visitor data separately.',
    next: 'I’d add a short note to each project explaining one technical decision, so visitors can learn how Pushpraj approached the work before opening the source.',
  },
  {
    slug: 'netflix-landing-page',
    title: 'Netflix Clone',
    category: ['Web'],
    image: '/netflix.webp',
    alt: 'Netflix India landing page study with a dark backdrop and large headline',
    height: 558,
    created: '2026-05-25',
    source: 'style.css',
    architecture: 'The HTML separates the navigation, hero copy and signup controls. The CSS places a translucent layer over the backdrop so that changing its opacity leaves the text and controls legible.',
    privacy: 'The sign-in and email controls are part of a visual exercise. They are not a Netflix account service. Do not enter personal details.',
    next: 'Check contrast against a wider range of backgrounds and test how longer translated headings wrap on narrow screens.',
    repo: 'Netflix-Clone',
    description: 'An independent HTML and CSS study of typography, contrast and layout on the Netflix India landing page.',
    stack: ['HTML', 'CSS', 'UI design'],
    challenge: 'A busy image behind a headline can make the text hard to read, especially on small screens.',
    solution: 'I used a dark overlay, centered type and a high-contrast signup button to keep the main action visible over the artwork.',
    insight: 'How do you dim just the artwork?',
    implementation: 'Applying opacity to the entire hero would also fade its text. I positioned a translucent black layer over the background image and placed the navigation and copy above it. This keeps the white lettering and red controls clear. The project is a frontend exercise and has no affiliation with Netflix.',
  },
]

export const profileProjects = projects.filter((p): p is Project & { evidence: Evidence } => !!p.evidence)

export const achievements = [
  [projects.length, 'Case studies'],
  [projects.filter(p => p.demo).length, 'Live demos'],
  [projects.filter(p => p.category.includes('AI')).length, 'AI projects'],
]
