import { useState } from 'react'
import ArtViewer from '../components/ArtViewer'
import Carousel from '../components/Carousel'
import { ResearchInMotion } from '../components/ResearchVideos'
import { PUBS } from '../data/publications'
import { newsItems } from '../data/news'
import './Home.css'

const base = import.meta.env.BASE_URL
const features = [
  {
    paper: PUBS.find(p => p.doi.endsWith('/adma.75433')),
    image: base + 'news/news11.jpg', id: 'ceramics', lines: ['Pollen-engraved', 'ceramic beads'],
    description: 'Pollen grains and the porous ceramic structure they leave behind',
  },
  {
    paper: PUBS.find(p => p.doi.endsWith('/j.mattod.2023.05.009')),
    image: base + 'intro/intro1.jpg', id: 'microparticles', lines: ['Microparticles by', 'microfluidic lithography'],
    description: 'Applications of microparticles produced by microfluidic lithography',
  },
  {
    paper: PUBS.find(p => p.doi.endsWith('/aenm.71517')),
    image: base + 'intro/intro5.jpg', id: 'energy', lines: ['Pollen paper for', 'energy harvesting'],
    description: 'A biodegradable, pollen-based paper nanogenerator',
  },
]

function Home({ watching }) {
  const [viewing, setViewing] = useState(null)
  return (
    <div className="home-content">
      <Carousel slides={features} onEnlarge={setViewing} viewing={!!viewing || watching} />

      <section className="home-profile" aria-label="About Chenchen Zhou">
        <div>
          <h1>Chenchen Zhou <span lang="zh-CN">周晨晨</span></h1>
          <p>Associate Professor · Ph.D. Supervisor</p>
          <p>School of Mechanical Engineering<br />Shanghai Jiao Tong University</p>
          <div className="profile-links">
            <a href="mailto:chenchen.zhou@sjtu.edu.cn">chenchen.zhou@sjtu.edu.cn</a>
            <a href="https://scholar.google.com/citations?user=vnR2fa8AAAAJ&hl=en" target="_blank" rel="noreferrer">
              Google Scholar
            </a>
          </div>
        </div>
        <div className="home-overview">
          <h2><a href="#/research">Research</a></h2>
          <p>At Max Lab, we study how microscopic structures shape the properties of materials and devices. Our research spans advanced lithography, microfluidics and bio-inspired materials, including porous ceramics and pollen paper.</p>
        </div>
      </section>

      <ResearchInMotion />

      <section className="home-section">
        <div className="home-section-heading">
          <h2>Latest News</h2>
          <a href="#/news">View all news</a>
        </div>
        <ul className="home-news">
          {newsItems.slice(0, 4).map(n => (
            <li key={n.link}>
              <a href={n.link} target="_blank" rel="noreferrer">
                <time dateTime={n.date}>{n.date.replace('-', '.')}</time>
                <span>{n.shortTitle || n.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-positions">
        <div>
          <h2>Open Positions</h2>
          <p>We are recruiting postdoctoral researchers and research assistants. We also welcome applications from prospective master’s and Ph.D. students for 2027 and 2028.</p>
        </div>
        <a href="#/positions">Application details</a>
      </section>

      {viewing && <ArtViewer item={viewing} close={() => setViewing(null)} />}
    </div>
  )
}

export default Home

