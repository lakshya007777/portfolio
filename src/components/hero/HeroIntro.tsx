import { ArrowDown, Download, Github } from 'lucide-react'
import { site } from '../../data/site'

export function HeroIntro({ showAll }: { showAll: () => void }) {
  const { year, degree, abbreviation, college, city } = site.education
  return (
    <div className="intro">
      <p className="availability"><span /> Available for freelance</p>
      <p className="hello">Hey, I’m</p>
      <h1>Lakshya <br />Kumar Singh<span>.</span></h1>
      <p className="bio">I’m a {year}-year {degree} {abbreviation} student at {college} in {city}. I design and build web apps, mobile interfaces and 2D games.</p>
      <div className="actions">
        <a className="btn primary" href="#works" onClick={showAll}>View my work <ArrowDown size={17} /></a>
        {site.resumeUrl && <a className="btn outline" href={site.resumeUrl} download aria-label="Download résumé"><Download size={17} /><span><span className="download-label">Download </span>résumé</span></a>}
        <a className={site.resumeUrl ? 'circle' : 'btn outline'} href={site.github} aria-label="GitHub profile" target="_blank" rel="me noreferrer">
          <Github size={18} />{!site.resumeUrl && 'GitHub'}
        </a>
      </div>
    </div>
  )
}
