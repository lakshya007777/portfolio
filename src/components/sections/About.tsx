import { useState } from 'react'
import { ArrowUpRight, Gamepad2, Plus } from 'lucide-react'
import { site } from '../../data/site'
import { GitHubContributions } from './GitHubContributions'

export function About() {
  const [play, setPlay] = useState(false)
  const { year, degree, program, abbreviation, college, area, city } = site.education
  return (
    <section id="about" className="band">
      <div className="wrap">
        <h2>About Me</h2>
        <p className="about-intro">
          <a href="/about/">{site.displayName}</a>, known as <a href={site.linkedin} rel="me noreferrer" target="_blank">{site.alternateName}</a> on LinkedIn, is a web developer and UI designer from {site.hometown}.
          He’s a {year}-year {degree} student in <a href={site.education.programUrl}>{program} ({abbreviation})</a> at {college} in {area}, {city}.
          He designs interfaces in Figma, builds web apps with React and TypeScript, and shares his code on GitHub as <a href={site.github} rel="me noreferrer" target="_blank">@{site.handle}</a>.
          His projects include <a href="/projects/fairness-audit/">Fairness Audit</a>, a Python tool for comparing model predictions across demographic groups,
          and <a href="/projects/deadline-guardian-ai/">Deadline Guardian AI</a>, a task planner for students.
        </p>
        <GitHubContributions />
        <div className="about-links">
          <a className="inline-link" href="/about/">More about {site.alternateName} <ArrowUpRight size={15} /></a>
          <a className="inline-link" href="/about/#github-calendar">How I count GitHub streaks <ArrowUpRight size={15} /></a>
          <details className="game" onToggle={e => setPlay(e.currentTarget.open)}>
            <summary><Gamepad2 size={19} /> Take a Dino Game break <Plus size={17} /></summary>
            {play && <iframe src="https://wayou.github.io/t-rex-runner/" title="Dino Game" loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin" className="mt-4 h-52 w-full rounded-xl bg-white" />}
          </details>
        </div>
      </div>
    </section>
  )
}
