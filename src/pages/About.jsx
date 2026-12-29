import { patents } from '../data/patents'
import './About.css'

const appointments = [
  ['2026 – Present', 'Shanghai Jiao Tong University', 'Tenure-Track Associate Professor', 'School of Mechanical Engineering'],
  ['2022 – 2026', 'Nanyang Technological University', 'Postdoctoral Researcher', 'School of Materials Science and Engineering'],
]
const education = [
  ['2017 – 2022', 'Tsinghua University', 'Ph.D.', 'School of Mechanical Engineering'],
  ['2013 – 2017', 'China Agricultural University', 'B.E.', 'College of Engineering'],
]
const honors = [
  ['2026', 'National High-Level Young Talent Program'],
  ['2026', 'Second Prize, Domestic Team Category, Taihu Cup International Elite Innovation and Entrepreneurship Competition (Grand Final)'],
  ['2026', 'First Prize (Team), Taihu Cup at Beihang University and the Yangtze River Delta Regional Round of the Xingkong Cup Global Science and Technology Innovation Competition'],
  ['2022', 'Sailing Award'],
  ['2021', 'Lushan Talent'],
  ['2017', 'Beijing Outstanding Graduate'],
  ['2017', 'Self-Strength Star'],
  ['2015', 'National Scholarship'],
]

function History({ title, entries }) {
  return (
    <section className="bio-section">
      <h2>{title}</h2>
      <ul className="bio-history">
        {entries.map(([years, institution, role, school]) => (
          <li key={institution}>
            <span className="bio-year">{years}</span>
            <div>
              <h3>{institution}</h3>
              <p>{role}, {school}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Service() {
  return (
    <section className="bio-section">
      <h2>Professional Service</h2>
      <div className="bio-service">
        <section>
          <h3>Editorial Service</h3>
          <p>Young Editorial Board Member, <em>Nano-Micro Letters</em>, <em>The Innovation</em> and <em>Advanced Bionics</em> <span>(2026 – Present)</span></p>
        </section>
        <section>
          <h3>Professional Memberships</h3>
          <p>Fixed Member, State Key Laboratory of Micro/Nano Engineering Science <span>(2026 – Present)</span></p>
          <p>Senior Member, Chinese Mechanical Engineering Society and Chinese Society of Micro/Nano Technology <span>(2026 – Present)</span></p>
          <p>Committee Member, Particle Preparation and Processing Committee, Chinese Society of Particuology <span>(2025 – Present)</span></p>
        </section>
        <section>
          <h3>Peer Review</h3>
          <p>Reviewer for journals including <em>Advanced Materials</em>, <em>Advanced Functional Materials</em>, <em>Applied Materials Today</em>, <em>Heliyon</em>, <em>Scientific Reports</em> and <em>Journal of Nanoparticle Research</em>.</p>
        </section>
      </div>
    </section>
  )
}

function PatentGroup({ title, records }) {
  return (
    <section className="bio-section">
      <h3>{title} ({records.length})</h3>
      <ol>
        {records.map(record => (
          <li key={record.id}>
            <p>{record.title}</p>
            <p>{record.authors}</p>
            <p className="patent-info">
              <span>{record.id}</span>
              <time dateTime={record.date}>{record.date}</time>
              <span>{record.status}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function About() {
  return (
    <article className="bio">
      <header className="bio-intro">
        <div>
          <h1>Chenchen Zhou <span lang="zh-CN">周晨晨</span></h1>
          <p>Associate Professor<br />Shanghai Jiao Tong University</p>
        </div>
        <div className="bio-text">
          <p>Chenchen Zhou joined the School of Mechanical Engineering at Shanghai Jiao Tong University in May 2026. He received his Ph.D. from Tsinghua University in 2022 and conducted postdoctoral research at Nanyang Technological University in Singapore.</p>
          <p>His research focuses on advanced lithography, micro- and nanofabrication, microfluidics and bio-inspired materials.</p>
        </div>
      </header>
      <History title="Academic Appointments" entries={appointments} />
      <History title="Education" entries={education} />
      <section className="bio-section">
        <h2>Honors and Awards</h2>
        <ul className="bio-honors">
          {honors.map(([year, name]) => (
            <li key={name}><span className="bio-year">{year}</span>{name}</li>
          ))}
        </ul>
      </section>
      <Service />
      <details className="bio-patents" onToggle={event => {
        const section = event.currentTarget
        if (section.open && section.getBoundingClientRect().top > window.innerHeight * .45) {
          section.querySelector('summary').scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          })
        }
      }}>
        <summary>
          <h2>Patents and Applications <span>({patents.length})</span></h2>
        </summary>
        <PatentGroup title="Granted Patents" records={patents.filter(p => p.status.startsWith('Granted'))} />
        <PatentGroup title="Pending Applications" records={patents.filter(p => p.status === 'In process')} />
      </details>
    </article>
  )
}
