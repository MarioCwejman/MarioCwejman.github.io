import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import sceneBackground from './assets/scene-background.jpg'
import gpoCatalog from './assets/work/gpo-catalog.jpg'
import hjulverkstanInventory from './assets/work/hjulverkstan-inventory.jpg'
import jojolionStation from './assets/work/jojolion-station.jpg'
import kaguraCorridor from './assets/work/kagura-corridor.jpg'
import newgameBestiary from './assets/work/newgame-bestiary.jpg'
import rtsUnits from './assets/work/rts-units.jpg'
import './App.css'
import './Front.css'

const pageLinks = {
  home: './',
  design: './?page=design',
  foundations: './?page=design#foundations',
  systems: './?page=design#systems',
  scenes: './?page=design#scenes',
}

const headline = ['Together', 'we', 'stay in motion']

const tickerItems = [
  'Signal led design',
  'Monochrome atmosphere',
  'Responsive by default',
  'Editorial pacing',
  'Measured animation',
]

const principles = [
  {
    id: '01',
    title: 'Signal first',
    copy:
      'Every section starts with a bold directional statement, then layers supporting detail after the eye is anchored.',
  },
  {
    id: '02',
    title: 'Measured contrast',
    copy:
      'The palette flips between ink and paper so the layout feels precise instead of noisy, while the grid stays constant.',
  },
  {
    id: '03',
    title: 'Motion with intent',
    copy:
      'Reveals, drift, and parallax do the storytelling. Nothing moves just because it can.',
  },
]

const modules = [
  {
    label: 'Hero frame',
    stat: 'Desktop + mobile',
    copy: 'A cinematic masthead with split typography, directional copy, and a hovering handset panel.',
  },
  {
    label: 'Foundations',
    stat: 'Type / grid / tone',
    copy: 'A paper-like board that exposes spacing, hierarchy, and the visual rules holding the system together.',
  },
  {
    label: 'Components',
    stat: 'Cards + telemetry',
    copy: 'Small modules echo the Figma component studies without flattening the page into a generic SaaS layout.',
  },
]

const scenes = [
  {
    tone: 'scene-water',
    title: 'Low tide',
    copy: 'A cold reflective panel that mirrors the photographic mood from the inspiration frames.',
  },
  {
    tone: 'scene-horizon',
    title: 'Far field',
    copy: 'Soft light, long gradients, and a distant glow keep the page from feeling static or sealed shut.',
  },
  {
    tone: 'scene-void',
    title: 'Night system',
    copy: 'Dense blacks and ruled lines create the terminal-meets-editorial tension visible in the source file.',
  },
]

const riseIn = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

const staggerIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.18 },
  },
}

function App() {
  const page = new URLSearchParams(window.location.search).get('page')

  return page === 'design' ? <DesignPage /> : <FrontPage />
}

// Sections without a page yet render muted and unclickable until they exist.
const frontNav = ['Notes', 'Resume', 'About', 'Contact']

// Screenshots copied from Mario's other projects in C:\Users\mario\.projects.
const work = [
  { project: 'Kagura', caption: 'Corridor render', src: kaguraCorridor },
  { project: 'New Game', caption: 'Bestiary page', src: newgameBestiary },
  { project: 'Roblox RTS', caption: 'Unit lineup', src: rtsUnits },
  { project: 'JoJolion Game', caption: 'Station', src: jojolionStation },
  { project: 'GPO Value Tracker', caption: 'Value catalog', src: gpoCatalog },
  { project: 'Hjulverkstan', caption: 'Shop inventory', src: hjulverkstanInventory },
]

const ease = [0.22, 1, 0.36, 1] as const

function FrontPage() {
  const [workOpen, setWorkOpen] = useState(false)

  useEffect(() => {
    if (!workOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setWorkOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [workOpen])

  return (
    <MotionConfig reducedMotion="user">
      <div className="front">
        <header className="front-head">
          <a className="front-name" href={pageLinks.home}>
            Cwejman
          </a>
          <button
            className="front-work-toggle"
            type="button"
            aria-expanded={workOpen}
            aria-controls="work-drawer"
            onClick={() => setWorkOpen((open) => !open)}
          >
            {workOpen ? 'Close' : `Work (${work.length})`}
          </button>
        </header>

        <main className="front-main">
          <motion.div
            className="front-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
          >
            <h1 className="front-title">
              <span>Together we</span>
              <span>stay in motion</span>
            </h1>
            <p className="front-line">
              Personal website and resume for Mario Cwejman
            </p>
          </motion.div>

          {/* Slot for the TouchDesigner visual; the sea photo holds it until a render exists. */}
          <motion.figure
            className="front-visual"
            initial={{ clipPath: 'inset(50% 0 50% 0)' }}
            animate={{ clipPath: 'inset(0% 0 0% 0)' }}
            transition={{ duration: 1.4, ease }}
          >
            <motion.img
              src={sceneBackground}
              alt="Indigo sea at dusk with an amber horizon"
              animate={{ scale: [1.02, 1.06, 1.02] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.figure>
        </main>

        <footer className="front-foot">
          <nav className="front-nav" aria-label="Sections">
            <button type="button" onClick={() => setWorkOpen(true)}>
              Work
            </button>
            {frontNav.map((item) => (
              <span key={item} aria-disabled="true" title="Coming soon">
                {item}
              </span>
            ))}
          </nav>
          <p className="front-mode">Editorial kinetic</p>
        </footer>

        <AnimatePresence>
          {workOpen && (
            <>
              <motion.div
                className="work-scrim"
                key="scrim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setWorkOpen(false)}
              />
              <motion.aside
                className="work-drawer"
                id="work-drawer"
                key="drawer"
                aria-label="Work"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.6, ease }}
              >
                <ul className="work-list">
                  {work.map((item) => (
                    <li key={item.src}>
                      <a href={item.src} target="_blank" rel="noreferrer">
                        <img src={item.src} alt={`${item.project}: ${item.caption}`} loading="lazy" />
                      </a>
                      <p>
                        <strong>{item.project}</strong>
                        <span>{item.caption}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}


function DesignPage() {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ block: 'start' })
    }, 80)

    return () => window.clearTimeout(timer)
  }, [])

  const { scrollYProgress } = useScroll()
  const skyDrift = useTransform(scrollYProgress, [0, 1], [0, 220])
  const stageLift = useTransform(scrollYProgress, [0, 1], [0, -110])
  const meadowScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const phoneDrift = useTransform(scrollYProgress, [0, 1], [0, 140])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href={pageLinks.home}>
          Cwejman
        </a>
        <nav className="topbar-nav" aria-label="Primary">
          <a href={pageLinks.home}>Front page</a>
          <a href={pageLinks.foundations}>Foundations</a>
          <a href={pageLinks.systems}>Components</a>
          <a href={pageLinks.scenes}>Scenes</a>
        </nav>
        <div className="topbar-meta">
          <span>Design page</span>
          <span>Expanded study</span>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <motion.div className="hero-sky" style={{ y: skyDrift }} />
          <motion.div className="hero-meadow" style={{ scaleX: meadowScale }} />
          <motion.div
            className="hero-orbit hero-orbit-left"
            animate={{ y: [0, -18, 0], opacity: [0.28, 0.5, 0.28] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-orbit hero-orbit-right"
            animate={{ y: [0, 16, 0], opacity: [0.16, 0.36, 0.16] }}
            transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              variants={staggerIn}
              initial="hidden"
              animate="show"
            >
              <motion.p className="eyebrow" variants={riseIn}>
                Design page / translated system / live motion
              </motion.p>

              <h1 className="headline" aria-label={headline.join(' ')}>
                {headline.map((line) => (
                  <motion.span
                    className="headline-line"
                    key={line}
                    variants={riseIn}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p className="lede" variants={riseIn}>
                The longer design page keeps the more interpretive version of
                the project: foundations, components, scenes, and the motion
                rules underneath the visual atmosphere.
              </motion.p>

              <motion.div className="hero-actions" variants={riseIn}>
                <a className="button button-primary" href={pageLinks.home}>
                  Back to front page
                </a>
                <a className="button button-secondary" href={pageLinks.scenes}>
                  Explore the scenes
                </a>
              </motion.div>

              <motion.ul className="hero-signals" variants={riseIn}>
                <li>
                  <span className="signal-label">Mode</span>
                  <strong>Editorial kinetic</strong>
                </li>
                <li>
                  <span className="signal-label">Build</span>
                  <strong>React + motion</strong>
                </li>
                <li>
                  <span className="signal-label">Output</span>
                  <strong>Desktop / tablet / mobile</strong>
                </li>
              </motion.ul>
            </motion.div>

            <motion.div className="hero-stage" style={{ y: stageLift }}>
              <motion.article
                className="desktop-card glass-panel"
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.25,
                  ease: 'easeOut',
                }}
              >
                <div className="panel-topline">
                  <span>Desktop</span>
                  <span>01 / Motion frame</span>
                </div>

                <div className="desktop-canvas">
                  <div className="desktop-noise" />
                  <div className="desktop-minihead">
                    <span className="mini-chip">Cwejman</span>
                    <span className="mini-chip">2026</span>
                  </div>

                  <div className="desktop-copy">
                    <p className="desktop-stack">
                      Together
                      <br />
                      we
                      <br />
                      stay in motion
                    </p>
                    <p className="desktop-emphasis">
                      The only
                      <br />
                      way
                    </p>
                  </div>

                  <p className="desktop-foot">
                    Measured movement, softened horizon, relentless direction.
                  </p>
                </div>
              </motion.article>

              <motion.aside
                className="phone-card glass-panel"
                style={{ y: phoneDrift }}
                initial={{ opacity: 0, x: 24, rotate: 4 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.45,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -14, rotate: -2, scale: 1.02 }}
              >
                <div className="panel-topline">
                  <span>Mobile</span>
                  <span>02 / Pulse</span>
                </div>
                <div className="phone-screen">
                  <span className="phone-kicker">Cwejman</span>
                  <p>
                    The
                    <br />
                    only
                    <br />
                    way
                  </p>
                  <small>
                    Strive
                    <br />
                    towards
                  </small>
                </div>
              </motion.aside>
            </motion.div>
          </div>

          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-light" id="foundations">
          <div className="section-heading">
            <span className="section-kicker">00 / Foundations</span>
            <h2>Clear rules underneath the atmosphere.</h2>
            <p>
              The reference file includes a stripped-back foundations frame.
              Here it becomes a living system board with spacing, type rhythm,
              and contrast cues laid out in the open.
            </p>
          </div>

          <div className="foundation-grid">
            <motion.article
              className="foundation-board"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="board-swatch-row">
                <span className="swatch swatch-ink" />
                <span className="swatch swatch-steel" />
                <span className="swatch swatch-fog" />
                <span className="board-caption">Monochrome field study</span>
              </div>

              <div className="board-ruler" />

              <div className="board-scale">
                <div>
                  <span>12</span>
                  <div />
                </div>
                <div>
                  <span>24</span>
                  <div />
                </div>
                <div>
                  <span>48</span>
                  <div />
                </div>
                <div>
                  <span>96</span>
                  <div />
                </div>
              </div>

              <div className="board-grid">
                <article>
                  <span className="board-label">Type</span>
                  <strong>Antonio / Manrope</strong>
                  <p>Compressed display paired with calm utility copy.</p>
                </article>
                <article>
                  <span className="board-label">Grid</span>
                  <strong>12 column desktop</strong>
                  <p>Rigid enough to feel technical, loose enough to breathe.</p>
                </article>
                <article>
                  <span className="board-label">Motion</span>
                  <strong>Reveal / drift / parallax</strong>
                  <p>Every move supports pacing, depth, or orientation.</p>
                </article>
              </div>
            </motion.article>

            <div className="principles-list">
              {principles.map((principle) => (
                <motion.article
                  className="principle-card"
                  key={principle.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  <span className="principle-id">{principle.id}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-dark" id="systems">
          <div className="section-heading inverse">
            <span className="section-kicker">00 / Components</span>
            <h2>Small modules, sharp behavior.</h2>
            <p>
              The component study in the Figma board suggested a sparse, almost
              terminal-like language. This version turns that into responsive
              cards, telemetry rows, and motion-aware panels.
            </p>
          </div>

          <div className="systems-grid">
            <motion.article
              className="terminal-window"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="terminal-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="terminal-body">
                <p>$ system.check --layout motion contrast</p>
                <p className="terminal-accent">grid ............ stable</p>
                <p className="terminal-accent">motion .......... calibrated</p>
                <p className="terminal-accent">type ............ locked</p>
                <p>status: ready to render</p>
              </div>
            </motion.article>

            <div className="module-stack">
              {modules.map((module, index) => (
                <motion.article
                  className="module-card"
                  key={module.label}
                  initial={{ opacity: 0, y: 42 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  }}
                >
                  <div className="module-topline">
                    <span>{module.label}</span>
                    <span>{module.stat}</span>
                  </div>
                  <p>{module.copy}</p>
                  <div className="module-meter">
                    <span />
                    <span />
                    <span />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-scenes" id="scenes">
          <div className="section-heading">
            <span className="section-kicker">00 / Scenes</span>
            <h2>Atmosphere treated as interface material.</h2>
            <p>
              Instead of dropping in generic gallery blocks, the lower section
              keeps the same directionality as the hero: horizon, water, void,
              and deliberate pacing between them.
            </p>
          </div>

          <div className="scenes-grid">
            {scenes.map((scene, index) => (
              <motion.article
                className={`scene-card ${scene.tone}`}
                key={scene.title}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
              >
                <div className="scene-overlay" />
                <div className="scene-copy">
                  <span className="scene-index">{`0${index + 1}`}</span>
                  <h3>{scene.title}</h3>
                  <p>{scene.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Cwejman / motion-led landing page / built from the provided Figma inspiration</p>
        <a href={pageLinks.home}>Back to front page</a>
      </footer>
    </div>
  )
}

export default App
