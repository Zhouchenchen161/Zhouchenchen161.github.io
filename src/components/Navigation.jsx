const destinations = [
  ['home', 'Home'],
  ['about', 'About'],
  ['research', 'Research'],
  ['people', 'People'],
  ['publications', 'Publications'],
  ['news', 'News'],
  ['gallery', 'Gallery'],
  ['positions', 'Open Positions'],
  ['contact', 'Contact'],
]

export default function Navigation({ page, openPage, className }) {
  return (
    <nav className={className}>
      {destinations.map(([id, label]) => (
        <button key={id} type="button" aria-current={page === id ? 'page' : undefined}
          onClick={() => openPage(id)}>{label}</button>
      ))}
    </nav>
  )
}
