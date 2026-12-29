import './People.css'

const phd = 'PhD Student'
const master = 'Master’s Student'
const undergraduate = 'Undergraduate Student'
const assistant = 'Research Assistant'

// The old page gave years without explaining them. Preserve the values here
// for verification and omit them from the displayed directory.
// By photo number: 1: 2026, 2: 2026, 3: 2025, 11: 2027, 4: 2026, 5: 2026,
// 6: 2024, 7: 2023, 8: 2024.
const members = [
  { photo: 1, name: 'Wenying Zhou', cn: '周文英', role: phd, position: '50% 25%' },
  { photo: 2, name: 'Mo Jun Hao', role: phd, coSupervised: true },
  { photo: 3, name: 'Hanna Kim', role: phd, coSupervised: true },
  { photo: 11, name: 'Dingxuan Wang', cn: '王鼎轩', role: phd },
  { photo: 4, name: 'Xinyue Zhang', cn: '张馨月', role: master, coSupervised: true },
  { photo: 5, name: 'Jiwon Lee', role: master, coSupervised: true },
  { photo: 6, name: 'Wenbo Li', cn: '李文博', role: undergraduate, position: '50% 62%', zoom: 2.1, origin: '68% 38%' },
  { photo: 7, name: 'SoonMin Kwon', role: undergraduate },
  { photo: 8, name: 'Tan Yi Hao', role: undergraduate, zoom: 1.2, origin: '50% 90%' },
  { photo: 9, name: 'Jie Liu', cn: '刘杰', role: assistant, zoom: 1.15, origin: '50% 55%' },
  { photo: 10, name: 'Ting Zhang', cn: '张婷', role: assistant, position: '50% 22%' },
]

const photoDir = import.meta.env.BASE_URL + 'photos/people/'

export default function People() {
  return (
    <section className="people-directory" aria-labelledby="people-title">
      <header className="people-intro">
        <div>
          <h1 id="people-title">People</h1>
          <p>Max Lab <span aria-hidden="true">·</span> Shanghai Jiao Tong University</p>
        </div>
        <div className="people-lead">
          <p>Principal Investigator</p>
          <h2>Chenchen Zhou <span lang="zh-CN">周晨晨</span></h2>
        </div>
      </header>

      <ul className="member-grid" role="list" aria-label="Lab members">
        {members.map(({ photo, name, cn, lang, role, coSupervised, position, zoom, origin }, i) => (
          <li key={photo} className="member">
            <div className="member-photo">
              <img
                src={photoDir + 'person' + photo + '.jpg'}
                alt=""
                loading={i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: position, scale: zoom, transformOrigin: origin }}
              />
            </div>
            <h2 lang={lang}>{name}{cn && <span lang="zh-CN">{cn}</span>}</h2>
            <p className="member-role">{role}</p>
            {coSupervised && <p className="member-note">Co-supervised</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
