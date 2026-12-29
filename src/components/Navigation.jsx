import { pages } from '../data/pages'

export default function Navigation({ page, openPage, className }) {
  return (
    <nav className={className}>
      {Object.entries(pages).map(([id, { label }]) => (
        <button key={id} type="button" aria-current={page === id ? 'page' : undefined}
          onClick={() => openPage(id)}>{label}</button>
      ))}
    </nav>
  )
}
