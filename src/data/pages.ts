import { bio, campus, course, demoLabel, education, educationIntro, educationLink, professionalProfiles, profileProjects, profiles, projectPath, projects, repository, site, sourceLink, type Project } from './site'

export const absolute = (path: string) => new URL(path, site.url).href
export const updated = '2026-12-21'
export const profileUpdated = '2026-12-22'
export type Section = {
  id?: string
  title: string
  text: string
  links?: string[][]
  code?: string
}
export type Page = {
  path: string
  modified?: string
  label: string
  heading: string
  title: string
  description: string
  lead: string
  sections: Section[]
  project?: Project
}

const projectLinks = (project: Project) => {
  const source = repository(project)
  return [
    ['Case study', projectPath(project)],
    ...(source ? [['GitHub', source]] : []),
    ...(project.demo ? [[demoLabel(project), project.demo]] : []),
  ]
}
const skills = [
  'I build interfaces with React and TypeScript. In this portfolio the filter buttons update the project grid, while ordinary links take you to case studies even when JavaScript is off.',
  'I sketch layouts and prototype interactions in Figma. In the stopwatch, I kept the time large and the weather panel small so a runner can read the digits at a glance.',
  'I started with C and C++. I use Python for data analysis in Fairness Audit and JavaScript for timing and collision detection in the browser.',
]
const projectSummary = (project: Project): Section => ({
  title: project.title,
  text: project.description + ' ' + project.solution,
  links: projectLinks(project),
})
const stopwatch = projects.find(p => p.slug === 'weather-stopwatch')!
export const pages: Page[] = [
  {
    path: '/about/', label: 'About', heading: 'About ' + site.alternateName, modified: profileUpdated,
    title: `${site.alternateName} | Web Developer from ${site.hometown}`,
    description: `${site.alternateName} (${site.displayName}) is a web developer from ${site.hometown}. He built Deadline Guardian AI and contributed to Fairness Audit.`,
    lead: `I’m ${site.displayName}, a web developer and UI designer from ${site.hometown}. I study at ${site.education.college} in ${site.education.city}. I go by ${site.alternateName} on LinkedIn and share my code as @${site.handle} on GitHub.`,
    sections: [
      { id: 'education', title: 'Where I study', text: educationIntro + ' I started programming in C and C++ before moving to web development.', links: [educationLink] },
      { title: 'What I build', text: 'I design interfaces in Figma and build web apps with React and TypeScript. I also make 2D games in JavaScript. I like projects that start with a question I can test, like whether my aim actually improves after a week of practice.', links: [['Explore my skills', '/skills/'], ['How I built Bumble bEEs', '/projects/bumble-bees/']] },
      ...profileProjects.map(p => ({
        id: p.slug, title: p.title, text: p.evidence.summary,
        links: [['Read the case study', projectPath(p)], ...(p.contribution ? [['My contribution on GitHub', p.contribution.url]] : []), [p.evidence.label, sourceLink(p)]],
      })),
      { title: 'Hackathon participation', text: 'I worked on Fairness Audit for the Build with AI Solution Challenge 2026. I also took part in TechSprint and Vibe2Ship.', links: [['My LinkedIn recap', site.participationPost], ['Hackathon records', '/achievements/']] },
      {
        id: 'portfolio', title: 'How I built lakshyasingh.dev',
        text: 'I wanted people to be able to read a case study even if the JavaScript never loads. I built this portfolio in React and TypeScript and generate the HTML for each project before deployment. Try turning off JavaScript and opening a project from the homepage. The filters disappear, but the project links and the full write-ups still work.',
        links: [['Browse my projects', '/#works'], ['Page generator on GitHub', site.github + '/portfolio/blob/main/scripts/generate-pages.mjs']],
      },
      {
        id: 'github-calendar', title: 'How my GitHub calendar counts a streak',
        text: 'I use Kolkata time for my contribution calendar so everyone sees the same streak. One test starts with contributions on 31 December and 1 January. The streak stays at two days throughout 2 January while I still have time to contribute. If I miss that day, it drops to zero on 3 January.',
        links: [['My GitHub calendar', '/#github'], ['Calendar code', site.github + '/portfolio/blob/main/src/data/contributions.ts'], ['Test cases', site.github + '/portfolio/blob/main/tests/contributions.test.mjs']],
      },
      { id: 'profiles', title: 'Official profiles', text: `I use @${site.handle} on both GitHub and Instagram. For project questions or freelance work, send me a message on LinkedIn.`, links: profiles },
    ],
  },
  {
    path: '/projects/', label: 'Projects', heading: 'Project library', modified: '2026-12-22',
    title: 'Web, AI and Game Projects | Lakshya Kumar Singh',
    description: 'Explore Lakshya Kumar Singh’s web projects, from Pushpraj Tripathi’s portfolio to Fairness Audit, Deadline Guardian AI and browser games.',
    lead: `I’m ${site.displayName}, a web developer from ${site.hometown}. I publish code as @${site.handle} on GitHub. These case studies explain the problems I worked on and the design decisions behind each solution.`,
    sections: projects.map(projectSummary),
  },
  {
    path: '/skills/', label: 'Skills', heading: 'Skills in practice',
    title: 'React, UI Design and Python Skills | Lakshya Kumar Singh',
    description: 'See how Lakshya Kumar Singh uses React, TypeScript, Figma, Canvas and Python, from responsive interfaces to model evaluation and game controls.',
    lead: 'My work starts with the interaction. What does someone need to see, what can they change and what should happen when they do?',
    sections: [
      { title: 'Frontend development', text: skills[0], links: [['Portfolio source', site.github + '/portfolio'], ['Deadline Guardian AI', '/projects/deadline-guardian-ai/']] },
      { title: 'Interface design', text: skills[1], links: [['Pushpraj Tripathi’s portfolio', '/projects/pushpraj-tripathi-portfolio/'], ['Weather Stopwatch', '/projects/weather-stopwatch/'], ['Landing page study', '/projects/netflix-landing-page/']] },
      { title: 'Programming and data', text: skills[2], links: [['Fairness Audit', '/projects/fairness-audit/'], ['Bumble bEEs', '/projects/bumble-bees/']] },
      { title: 'How I check my work', text: 'For this portfolio, I test the production HTML as well as the interactive site. A project link should reach the right page, the page should identify its author and a reader should be able to follow the explanation without running a script.', links: [['Read my engineering notes', '/blog/']] },
    ],
  },
  {
    path: '/experience/', label: 'Experience', heading: 'Project experience',
    title: 'Development Experience and Milestones | Lakshya Kumar Singh',
    description: 'Follow Lakshya Kumar Singh’s project history from his first portfolio experiments to a fairness toolkit, browser games and a prerendered React site.',
    lead: 'These milestones document my own projects. Each links to a public repository or a change you can inspect.',
    sections: [...site.milestones].reverse().map(([date, title, text, repo]) => ({
      title: date + ' · ' + title, text, links: [['View on GitHub', site.github + '/' + repo]],
    })),
  },
  {
    path: '/achievements/', label: 'Achievements', heading: 'Hackathons and certificates',
    title: 'Hackathons and Certificates | Lakshya Kumar Singh',
    description: 'Find Lakshya Kumar Singh’s TechSprint participation record, Build with AI Solution Challenge 2026 project and Vibe2Ship participation post.',
    lead: 'I’m ' + site.displayName + '. I took part in TechSprint, the Build with AI Solution Challenge and Vibe2Ship. Here’s where you can find my participation records and code.',
    sections: [
      { title: 'TechSprint Hackathon', text: 'Google Developer Groups on Campus issued my certificate of participation in January 2026. I list it under Licenses & Certifications on LinkedIn.', links: [['View my LinkedIn profile', site.linkedin]] },
      { title: 'Build with AI Solution Challenge 2026', text: 'Our team worked on Fairness Audit to check whether an accurate model makes more mistakes for some groups than others. The backend connects the analysis to an explanation step and lets the user export a report for review.', links: [['Read the case study', '/projects/fairness-audit/'], ['See the challenge reference in the API', site.github + '/FairnessAudit/blob/main/backend/main.py']] },
      { title: 'Vibe2Ship', text: 'I also participated in the Vibe2Ship coding hackathon. I shared a recap of that event and the Build with AI Solution Challenge together on LinkedIn.', links: [['Read my participation post', site.participationPost]] },
    ],
  },
  {
    path: '/blog/', label: 'Blog', heading: 'Why a stopwatch can miss a tick and still keep time',
    title: 'Timing a JavaScript Stopwatch | Lakshya Kumar Singh',
    description: 'Lakshya Kumar Singh explains how Weather Stopwatch measures elapsed time, handles delayed callbacks and resumes after a pause. Includes a reproducible test.',
    lead: 'Weather Stopwatch asks the browser to refresh the display every 10 milliseconds. What happens if the next update arrives 70 milliseconds late?',
    sections: [
      { title: 'Count time between readings', text: 'Imagine starting at 1,000 ms and getting the first callback at 1,080 ms. Adding 10 ms for the one callback would show 0.01 seconds. Subtracting the start time gives 80 ms, so the display jumps straight to 0.08 seconds.', code: 'const currentTime = Date.now()\nelapsedTime = currentTime - startTime' },
      { title: 'Keep the pause out of the result', text: 'On stop, I record the elapsed duration and clear the interval. On resume, I subtract that duration from the current clock reading to get a new start time. If I pause after 2 seconds and wait 5 seconds, the next reading should still be close to 2 seconds.', code: 'startTime = Date.now() - elapsedTime\ntimer = setInterval(update, 10)' },
      { title: 'Try it in two tabs', text: 'Start the timer, switch to another tab for a few seconds, then return. Compare the result with a separate clock. Next, pause before switching away. The second run should exclude the time you spent away. Browser scheduling varies, so compare elapsed seconds instead of counting redraws.', links: [['Open the stopwatch', stopwatch.demo!], ['Inspect script.js', repository(stopwatch) + '/blob/main/script.js']] },
      { title: 'One limitation', text: 'Date.now() reads the system clock. Changing that clock during a run can change the result. For a future version I would try performance.now() and test the same pause and resume sequence, including what happens when the device sleeps.', links: [['Weather Stopwatch case study', projectPath(stopwatch)], ['MDN on performance.now()', 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now']] },
    ],
  },
  {
    path: '/contact/', label: 'Contact', heading: 'Let’s work together',
    title: 'Contact Lakshya Kumar Singh | Web Development and UI Design',
    description: 'Contact Lakshya Kumar Singh on LinkedIn for freelance web development and UI design, or find the source repository for a project question.',
    lead: 'I’m ' + site.displayName + ', a web developer and UI designer studying in Kolkata. The best way to reach me about freelance work is a LinkedIn message.',
    sections: [
      { title: 'For a website, app or game', text: 'Tell me who will use it, what they should be able to do and when you need it. A rough sketch or a public example is enough to start a conversation.', links: [['Message me on LinkedIn', site.linkedin], ['Read my résumé', '/resume/']] },
      { title: 'For a project question', text: 'Find the project in my library and follow its GitHub link. For a bug report, include the browser, what you tried and what you expected to happen. Leave out passwords, API keys and private files.', links: [['Find a repository', '/projects/']] },
      { title: 'Official profiles', text: `You’ll find me as ${site.alternateName} on LinkedIn and @${site.handle} on both GitHub and Instagram.`, links: profiles },
    ],
  },
  {
    path: '/resume/', label: 'Résumé', heading: site.displayName,
    title: 'Lakshya Kumar Singh Résumé | Web Developer and UI Designer',
    description: 'Read or download Lakshya Kumar Singh’s résumé with education at Techno Main Salt Lake, technical skills, project examples and professional profiles.',
    lead: site.role + ' from ' + site.hometown + '. I build web apps, interactive tools and browser games.',
    sections: [
      { title: 'Education', text: education + '. ' + campus + '.', links: [educationLink] },
      ...site.skills.map(([title,...items]) => ({ title, text: items.join(' · ') })),
      ...projects.slice(0,3).map(p => ({ title: p.title, text: p.description, links: [['Read the case study', projectPath(p)]] })),
      { title: 'Contact', text: 'For freelance work, contact me on LinkedIn.', links: professionalProfiles },
    ],
  },
  ...projects.map((project): Page => ({
    path: projectPath(project), label: project.title, heading: project.title, project,
    title: project.title + ' Case Study | ' + site.displayName,
    description: project.description + ' Case study by ' + site.displayName + '.',
    lead: project.description,
    sections: [
      ...(project.contribution ? [{
        title: 'My contribution', text: project.contribution.text,
        links: [['My commit in the team repository', project.contribution.url]],
      }] : []),
      { title: 'The problem', text: project.challenge },
      { title: 'How it works', text: project.solution },
      { title: 'Architecture', text: project.architecture, links: project.repo && !project.evidence
        ? [['Inspect the implementation on GitHub', sourceLink(project)]]
        : undefined },
      { id: 'implementation', title: project.insight, text: project.implementation, links: project.evidence
        ? [[project.evidence.label, sourceLink(project)]]
        : undefined },
      { title: 'Privacy and security', text: project.privacy },
      { title: 'What I’d improve next', text: project.next },
    ],
  })),
]

export const home: Page = {
  path: '/', label: 'Home', heading: site.alternateName, modified: '2026-12-22',
  title: site.alternateName + ' | Web Developer & UI Designer',
  description: bio, lead: bio, sections: [],
}
export const profileKeywords = [site.displayName, site.alternateName, 'web developer', 'UI designer',
  'React', 'TypeScript', course, site.education.year + '-year ' + course + ' student',
  site.education.program, site.education.college, site.education.area,
  site.education.city, site.hometown]
