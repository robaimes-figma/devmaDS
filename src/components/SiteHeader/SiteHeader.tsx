import { Container } from '../Container'
import styles from './SiteHeader.module.css'

export interface NavLink {
  label: string
  href: string
}

export interface SiteHeaderProps {
  brand: string
  brandAccent?: string
  links?: NavLink[]
  actions?: React.ReactNode
}

export function SiteHeader({ brand, brandAccent = 'DS', links = [], actions }: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <a className={styles.brand} href="#top">
          <span>{brand}</span>
          <span className={styles.brandAccent}>{brandAccent}</span>
        </a>
        <nav className={styles.nav} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        {actions ? <div>{actions}</div> : null}
      </Container>
    </header>
  )
}
