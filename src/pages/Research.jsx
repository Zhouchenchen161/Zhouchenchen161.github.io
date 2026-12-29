import { useState } from 'react'
import ArtViewer from '../components/ArtViewer'
import { PUBS } from '../data/publications'
import './Research.css'

function figure(file, doi, description) {
  return {
    image: import.meta.env.BASE_URL + file,
    paper: PUBS.find(entry => entry.doi === 'https://doi.org/' + doi),
    description,
  }
}

const lithography = figure('intro/intro3.jpg', '10.1016/j.mattod.2023.05.009',
  'Microfluidic lithography methods and the three-dimensional particle shapes they produce')
const ceramics = figure('intro/intro2.jpg', '10.1038/s41467-024-53016-8',
  'Microfluidic fabrication of ceramic particles with interlocking shapes')
const pollen = figure('papers/paper3.jpg', '10.1146/annurev-chembioeng-101121-085959',
  'Plant pollen, its structure and the materials made from it, including microgels, paper and sponges')

function Illustration({ item, enlarge }) {
  return (
    <button type="button" className="study-illustration" onClick={() => enlarge(item)}
      aria-haspopup="dialog" aria-label={'Enlarge figure for ' + item.paper.title}>
      <img src={item.image} alt={item.description} loading={item === lithography ? 'eager' : 'lazy'} />
    </button>
  )
}

function Citation({ paper }) {
  return (
    <div className="study-citation">
      <a href={paper.doi} target="_blank" rel="noreferrer">{paper.title}</a>
      <p><em>{paper.journal}</em>, {paper.year}</p>
    </div>
  )
}

export default function Research() {
  const [viewing, setViewing] = useState(null)

  return (
    <article className="studies">
      <header className="studies-intro">
        <h1>Research</h1>
        <p>At Max Lab, we study how to make structures at the micro- and nanoscale and how their shape, spacing and composition affect the way they work. Our research ranges from lithography systems and resonators to semiconductor devices and bio-inspired materials.</p>
      </header>

      <section className="study-feature">
        <h2>Micro/Nanofabrication and Advanced Lithography Systems</h2>
        <Illustration item={lithography} enlarge={setViewing} />
        <div className="study-copy">
          <p>We study how to form micro- and nanoscale structures and how to design key components for advanced lithography systems.</p>
          <p>In microfluidic lithography, a flat pattern of light can produce a three-dimensional particle. Light hardens selected regions of a liquid inside a channel. Both the shape of the channel and the angle of illumination determine the shape of the particle.</p>
          <Citation paper={lithography.paper} />
        </div>
      </section>

      <div className="study-pair">
        <section>
          <h2>Multiscale Metamaterial Resonators</h2>
          <p>How do the vibrations of individual micropillars shape the response of a metamaterial resonator? We study how the geometry and spacing of the pillars affect the frequencies at which the entire array resonates.</p>
        </section>
        <section>
          <h2>Semiconductor and Microchip Materials, Device Design and Fabrication</h2>
          <p>How closely must a fabricated structure match its design for a microchip to work as intended? We study how material selection, device design and small variations in feature size during fabrication affect the performance of semiconductor devices.</p>
        </section>
      </div>

      <section className="study-materials">
        <h2>Microfluidics and <span>Bio-inspired</span> Materials</h2>
        <p>We use microfluidic channels to make ceramic particles that fit together like pieces of a puzzle. Pollen grains offer another way to shape materials. They inspire superhydrophobic surfaces and serve as templates for porous ceramic beads made from liquid marbles. We also study recyclable, biodegradable pollen paper for energy harvesting.</p>
        <div className="study-figures">
          {[ceramics, pollen].map(item => (
            <figure key={item.paper.doi}>
              <Illustration item={item} enlarge={setViewing} />
              <figcaption><Citation paper={item.paper} /></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <nav className="study-links" aria-label="Related pages">
        <a href="#/publications">Publications</a>
        <a href="#/positions">Open Positions</a>
      </nav>
      {viewing && <ArtViewer item={viewing} close={() => setViewing(null)} />}
    </article>
  )
}
