import { researchAreas } from '../data/research'
import './Positions.css'

const email = 'chenchen.zhou@sjtu.edu.cn'

const roles = [
  {
    id: 'postdoc',
    title: 'Postdoctoral Researchers',
    status: 'Full-time · 2 openings',
    description: 'Applicants should have a PhD in mechanical engineering, optics, materials science, instrumentation, chemistry, physics, or a related field. Hands-on experience in micro/nanomanufacturing, metamaterials, or precision metrology is welcome.',
    action: 'Email your CV',
    subject: 'Postdoc Application',
  },
  {
    id: 'research-assistant',
    title: 'Research Assistants',
    status: 'Full-time · Several openings',
    description: 'Applicants with a bachelor’s or master’s degree are welcome. We value hands-on research or engineering experience and an interest in contributing to the lab over the longer term.',
    action: 'Email your CV',
    subject: 'Research Assistant Application',
  },
  {
    id: 'graduate',
    title: 'PhD and Master’s Students',
    status: '2027 and 2028 intakes',
    description: 'Graduate projects are available in the research areas listed below. We welcome students from mechanics, materials science, physics, optics, electronics, chemistry, and computer science. Please follow SJTU’s graduate admissions requirements for your intended intake.',
    action: 'Email your CV',
    degrees: ['PhD', 'Master’s'],
  },
  {
    id: 'undergraduate',
    title: 'Undergraduate Interns',
    status: 'Rolling applications',
    description: 'Undergraduates are welcome to get in touch about summer research projects or graduation theses. Let us know which topics interest you and when you would be available.',
    action: 'Ask about a project',
    subject: 'Undergraduate Internship',
  },
]

const topics = Object.values(researchAreas)

function ApplicationLinks({ role }) {
  const subjects = role.degrees
    ? role.degrees.map(degree => degree + ' Application')
    : [role.subject]
  return (
    <div className="recruitment-actions">
      {subjects.map((subject, index) => {
        const label = role.degrees ? `${role.action} (${role.degrees[index]})` : role.action
        const topic = `${subject} – [Year] – [Full Name] – [University]`
        return (
          <a key={subject} className="recruitment-link" aria-label={`${label} for ${role.title}`}
            href={`mailto:${email}?subject=${encodeURIComponent(topic)}`}>
            {label} <span aria-hidden="true">↗</span>
          </a>
        )
      })}
    </div>
  )
}

export default function Positions() {
  return (
    <section className="recruitment" aria-labelledby="positions-title">
      <header className="recruitment-intro">
        <div>
          <h1 id="positions-title">Open Positions</h1>
          <p>Max Lab <span aria-hidden="true">·</span> Shanghai Jiao Tong University</p>
        </div>
        <a className="recruitment-link" href={`mailto:${email}`}>{email}</a>
        <p className="recruitment-welcome">We welcome exchange students and international students to contact us about research opportunities at Max Lab.</p>
      </header>

      <div className="recruitment-roles">
        {roles.map(role => (
          <section className="recruitment-row" key={role.id} aria-labelledby={role.id + '-title'}>
            <div>
              <h2 id={role.id + '-title'}>{role.title}</h2>
              <p className="recruitment-status">{role.status}</p>
            </div>
            <div className="recruitment-details">
              <p>{role.description}</p>
              <ApplicationLinks role={role} />
            </div>
          </section>
        ))}
      </div>

      <section className="recruitment-row" aria-labelledby="apply-title">
        <h2 id="apply-title">How to Apply</h2>
        <div className="recruitment-details">
          <p>Email your CV to <a className="application-email" href={`mailto:${email}`}>{email}</a>.
            Briefly describe your research interests, the position you’re applying for and when you can start.</p>
          <p>The links above fill in the subject line. Replace the bracketed text with your start year, full name and university.</p>
          <p>Example subject<br /><em>PhD Application – 2027 – Zhang San – Tsinghua University</em></p>
        </div>
      </section>

      <section className="recruitment-row recruitment-research" aria-labelledby="recruitment-research-title">
        <h2 id="recruitment-research-title">Research Directions</h2>
        <div className="recruitment-details">
          <ul>{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          <a className="recruitment-link" href="#/research">Explore our research <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </section>
  )
}
