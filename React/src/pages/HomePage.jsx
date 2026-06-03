import { checklist, highlights } from '../data/siteContent.js'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Vite + React starter</p>
        <h1>Built to run fast now and migrate cleanly to Next.js later.</h1>
        <p className={styles.intro}>
          This project uses plain React components, portable data files, and CSS
          Modules so the same UI can be moved into a Next.js app with minimal
          cleanup.
        </p>
        <div className={styles.actions}>
          <a className={styles.primaryAction} href="#highlights">
            View structure
          </a>
          <a
            className={styles.secondaryAction}
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            Next.js docs
          </a>
        </div>
      </section>

      <section className={styles.panel} id="highlights">
        <div className={styles.panelHeader}>
          <p className={styles.sectionLabel}>Why this structure works</p>
          <h2>Compatibility choices</h2>
        </div>
        <div className={styles.cardGrid}>
          {highlights.map((item) => (
            <article className={styles.card} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <p className={styles.sectionLabel}>Migration checklist</p>
          <h2>When you move this into Next.js</h2>
        </div>
        <ol className={styles.checklist}>
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
    </main>
  )
}

export default HomePage
