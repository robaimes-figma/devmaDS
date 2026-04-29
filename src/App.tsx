import { Button } from './components'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <h1 className={styles.title}>Design system</h1>
        <p className={styles.lede}>
          React components and CSS tokens live in <code>src/components</code> and{' '}
          <code>src/tokens</code>. When you add a Figma file, these names can drive variables and
          component APIs there.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="button-heading">
        <h2 id="button-heading" className={styles.sectionTitle}>
          Button
        </h2>
        <div className={styles.row}>
          <span className={styles.label}>Variant</span>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <div className={styles.row} style={{ marginTop: 'var(--space-4)' }}>
          <span className={styles.label}>Size</span>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className={styles.row} style={{ marginTop: 'var(--space-4)' }}>
          <span className={styles.label}>State</span>
          <Button disabled>Disabled</Button>
        </div>
      </section>
    </div>
  )
}
