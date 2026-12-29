import { PUBS } from './publications.js'

const journalNames = new Map([
  ['am', 'Advanced Materials'],
  ['afm', 'Advanced Functional Materials'],
  ['aem', 'Advanced Energy Materials'],
  ['jacs', 'Journal of the American Chemical Society'],
  ['nc', 'Nature Communications'],
  ['mt', 'Materials Today'],
  ['addr', 'Advanced Drug Delivery Reviews'],
])

function words(text) {
  return text.normalize('NFKC').toLowerCase()
    .replace(/\b(?:[a-z]\.){2,}/g, initials => initials.replaceAll('.', ''))
    .replace(/\bmicro[\s-]?fluidics?\b/g, 'microfluidic')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

const index = PUBS.map(paper => {
  const authors = words(paper.authors)
  const aliases = /\bc zhou\b/.test(authors) ? 'chenchen zhou 周晨晨' : ''
  const text = words([paper.title, authors, aliases, paper.journal, paper.year, paper.doi].join(' '))
  const names = paper.authors.split(',').map(name => words(name).replaceAll(' ', ''))
  return { paper, text, names }
})

const journals = new Set(PUBS.map(paper => words(paper.journal)))

export function searchPublications(query, year) {
  const keyword = words(query)
  const terms = keyword.split(' ')
  const authorQuery = /^(?:[a-z] ){1,3}[a-z]{2,}$/.test(keyword)
  return index.filter(({ paper, text, names }) => {
    if (year && paper.year !== Number(year)) return false
    if (!query.trim()) return true
    if (!keyword) return false
    if (journals.has(keyword)) return words(paper.journal) === keyword
    if (authorQuery) return names.includes(keyword.replaceAll(' ', ''))
    if (names.includes(keyword)) return true
    return terms.every(term => {
      // Short names must not match inside longer words, e.g. AM in ceramic.
      if (journalNames.has(term)) return paper.journal === journalNames.get(term)
      if (term.length <= 2) return text.split(' ').includes(term)
      return text.includes(term)
    })
  }).map(entry => entry.paper)
}
