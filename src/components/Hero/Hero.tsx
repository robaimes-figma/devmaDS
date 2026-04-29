import { Container } from '../Container'
import { Heading, Text } from '../Typography'
import styles from './Hero.module.css'

export interface HeroProps {
  eyebrow?: string
  title: string
  subtitle?: string
  children?: React.ReactNode
}

export function Hero({ eyebrow, title, subtitle, children }: HeroProps) {
  return (
    <section className={styles.hero} aria-label="Hero">
      <Container className={styles.inner}>
        {eyebrow ? <p className={styles.kicker}>{eyebrow}</p> : null}
        <Heading level={1} visual="display">
          {title}
        </Heading>
        {subtitle ? (
          <Text as="p" size="lead" style={{ marginTop: 'var(--space-6)', maxWidth: '36rem' }}>
            {subtitle}
          </Text>
        ) : null}
        {children ? <div className={styles.actions}>{children}</div> : null}
      </Container>
    </section>
  )
}
