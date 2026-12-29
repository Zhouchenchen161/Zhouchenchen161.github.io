import CampusMap from '../components/CampusMap'
import './Contact.css'

const campusMap = 'https://map.sjtu.edu.cn/'
const amap = 'https://uri.amap.com/search?keyword=' +
  encodeURIComponent('上海交通大学闵行校区思源门') + '&city=' + encodeURIComponent('上海')

export default function Contact() {
  return (
    <section className="lab-contact" aria-labelledby="contact-title">
      <header className="lab-contact-intro">
        <h1 id="contact-title">Contact</h1>
        <p>Max Lab <span aria-hidden="true">·</span> Shanghai Jiao Tong University</p>
      </header>

      <div className="lab-contact-grid">
        <section className="lab-contact-details" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title">Contact Details</h2>
          <dl>
            <dt>Email</dt>
            <dd><a href="mailto:chenchen.zhou@sjtu.edu.cn">chenchen.zhou@sjtu.edu.cn</a></dd>
            <dt>Phone</dt>
            <dd><a href="tel:+862134208629">+86 21 3420 8629</a></dd>
            <dt>Institute</dt>
            <dd>Institute of Manufacturing Technology and Equipment Automation</dd>
            <dt>Office</dt>
            <dd>
              <address>
                <strong>Room A732</strong><br />
                School of Mechanical Engineering<br />
                Shanghai Jiao Tong University, Minhang Campus<br />
                800 Dongchuan Road, Minhang District<br />
                Shanghai, China
              </address>
              <p className="lab-contact-cn" lang="zh-CN">上海市闵行区东川路800号<br />上海交通大学闵行校区<br />机械与动力工程学院A楼732室</p>
            </dd>
          </dl>
        </section>

        <section className="lab-contact-visit" aria-labelledby="contact-map-title">
          <h2 id="contact-map-title">Minhang Campus Map</h2>
          <p>Siyuan Gate is the campus entrance at 800 Dongchuan Road.</p>
          <figure>
            <CampusMap />
            <figcaption>Campus entrance overview. For buildings and campus paths, use the official map.</figcaption>
          </figure>
          <div className="lab-contact-map-links">
            <a href={campusMap} target="_blank" rel="noreferrer">Official interactive map <span aria-hidden="true">↗</span></a>
            <a href={amap} target="_blank" rel="noreferrer">Open in Amap <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </div>
    </section>
  )
}
