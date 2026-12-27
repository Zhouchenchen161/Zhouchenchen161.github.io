import { useState } from 'react'
import { newsItems } from '../data/news'
import './News.css'

const news = [...newsItems].sort((a, b) => b.date.localeCompare(a.date))
const categories = [...new Set(news.map(item => item.type))]
const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const categoryName = { Publication: 'Research', Editorial: 'Editorial', 'Webinar/Live': 'Webinar' }

export default function News() {
  const [category, setCategory] = useState('')
  const shown = category ? news.filter(item => item.type === category) : news
  const months = [...new Set(shown.map(item => item.date))]

  return (
    <section className="news-page" aria-labelledby="news-title">
      <header className="news-heading">
        <h1 id="news-title">News</h1>
        <select aria-label="News category" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(type => <option key={type} value={type}>{categoryName[type] ?? type}</option>)}
        </select>
      </header>

      <p className="news-count" role="status">{category ? `${shown.length} ${shown.length === 1 ? 'update' : 'updates'}` : ''}</p>
      {months.map(month => (
        <section key={month} className="news-month" aria-labelledby={`news-month-${month}`}>
          <h2 id={`news-month-${month}`}>
            <time dateTime={month}>{monthFormat.format(new Date(`${month}-01T00:00:00Z`))}</time>
          </h2>
          <ul role="list">
            {shown.filter(item => item.date === month).map(item => (
              <li className="news-story" key={item.link}>
                <article>
                  {item.img && (
                    <img className={'news-thumb' + (item.type === 'Publication' ? ' news-thumb-contained' : '')}
                      src={item.img} alt="" loading={item === shown[0] ? 'eager' : 'lazy'} decoding="async" />
                  )}
                  <div className="news-copy">
                    <p className="news-category">{categoryName[item.type] ?? item.type}</p>
                    <h3><a href={item.link} target="_blank" rel="noreferrer">
                      {item.shortTitle ?? item.title}<span className="news-arrow" aria-hidden="true">&nbsp;↗</span>
                    </a></h3>
                    <p className="news-summary">{item.summary ?? item.desc}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}
