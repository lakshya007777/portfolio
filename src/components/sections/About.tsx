import { useState } from 'react'
import { ArrowUpRight, Gamepad2, Plus } from 'lucide-react'
import { site } from '../../data/site'

export function About() {
  const [play, setPlay] = useState(false)
  return (
    <section id="about" className="band">
      <div className="wrap about-grid">
        <img className="landscape" src="/about-photo.png" alt={site.displayName + ' in the mountains'} loading="lazy" width="1600" height="934" />
        <div>
          <h2>About me<span>.</span></h2>
          <p>I’m Lakshya Kumar Singh, a web developer and UI designer. I started with C and C++ before moving into web development. These days I sketch interfaces in Figma, build them with React and TypeScript, and make 2D games in JavaScript.</p>
          <p>Some of my favorite projects started with small frustrations. I wanted better aim in games, so I made Bumble bEEs. I wanted to check the weather before a run, so I put it right on a stopwatch.</p>
          <p>I’m a hackathon winner with 25+ events behind me. One question I’m exploring through <a className="inline-link" href={site.github + '/FairnessAudit'}>Fairness Audit <ArrowUpRight size={15} /></a> is how a machine learning model can score well overall and still let some groups down.</p>
          <details className="game" onToggle={e => setPlay(e.currentTarget.open)}>
            <summary><Gamepad2 size={19} /> Take a Dino Game break <Plus size={17} /></summary>
            {play && <iframe src="https://wayou.github.io/t-rex-runner/" title="Dino Game" loading="lazy" className="mt-4 h-52 w-full rounded-xl bg-white" />}
          </details>
        </div>
      </div>
    </section>
  )
}
