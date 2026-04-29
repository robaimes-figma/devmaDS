import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  Field,
  Heading,
  Hero,
  LinkButton,
  SiteHeader,
  Stack,
  Tabs,
  Text,
  TextLink,
} from './components'
import styles from './App.module.css'

const navLinks = [
  { label: 'Tokens', href: '#tokens' },
  { label: 'Components', href: '#components' },
  { label: 'Patterns', href: '#patterns' },
]

export default function App() {
  return (
    <div id="top" className={styles.page}>
      <SiteHeader
        brand="Adventure"
        brandAccent="DS"
        links={navLinks}
        actions={
          <Stack direction="row" gap={2}>
            <Button variant="ghost" size="sm" shape="rounded">
              Sign in
            </Button>
            <Button variant="primary" size="sm">
              Book a drive
            </Button>
          </Stack>
        }
      />

      <Hero
        eyebrow="Electric · exploration · craft"
        title="Components designed for the open road"
        subtitle="A React token layer and UI kit inspired by the cinematic, nature-forward marketing language of sites like Rivian — built for your product, not a rebrand of theirs."
      >
        <LinkButton href="https://rivian.com/" target="_blank" rel="noreferrer noopener">
          View reference site
        </LinkButton>
        <Button variant="secondary" size="lg">
          Explore kit
        </Button>
      </Hero>

      <section id="tokens" className={styles.section} aria-labelledby="tokens-heading">
        <Container>
          <Badge tone="accent">Foundation</Badge>
          <Heading id="tokens-heading" level={2} visual="titleMd" style={{ marginTop: 'var(--space-4)' }}>
            Color & motion tokens
          </Heading>
          <Text tone="muted" size="lead" style={{ marginTop: 'var(--space-4)', maxWidth: '40rem' }}>
            Semantic CSS variables in <code style={{ fontFamily: 'var(--font-mono)' }}>src/tokens/tokens.css</code>{' '}
            map cleanly to a future Figma variable collection (forest neutrals + charge accent).
          </Text>
          <div className={styles.swatches}>
            {[
              { label: 'bg-page', var: '--color-bg-page' },
              { label: 'bg-elevated', var: '--color-bg-elevated' },
              { label: 'charge', var: '--ds-charge' },
              { label: 'sunrise', var: '--ds-sunrise' },
              { label: 'text', var: '--color-text-default' },
              { label: 'muted', var: '--color-text-muted' },
            ].map((s) => (
              <div key={s.label}>
                <div className={styles.swatch} style={{ background: `var(${s.var})` }} title={s.var} />
                <p className={styles.swatchLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="components" className={`${styles.section} ${styles.sectionMuted}`}>
        <Container>
          <Badge tone="success">Library</Badge>
          <Heading level={2} visual="titleMd" style={{ marginTop: 'var(--space-4)' }}>
            Components
          </Heading>
          <Stack gap={8} style={{ marginTop: 'var(--space-10)' }}>
            <Card padding="lg">
              <Heading level={3} visual="titleSm">
                Buttons
              </Heading>
              <Text tone="muted" style={{ marginTop: 'var(--space-2)' }}>
                Pill primary CTAs, outline secondaries, ghost actions — tuned for dark UI first.
              </Text>
              <Stack direction="row" gap={3} style={{ marginTop: 'var(--space-6)', flexWrap: 'wrap' }}>
                <Button variant="primary">Reserve</Button>
                <Button variant="secondary">Build yours</Button>
                <Button variant="ghost">Compare</Button>
                <Button variant="primary" size="sm" shape="rounded">
                  Compact
                </Button>
              </Stack>
            </Card>

            <Card padding="lg">
              <Heading level={3} visual="titleSm">
                Form field
              </Heading>
              <div style={{ maxWidth: '22rem', marginTop: 'var(--space-6)' }}>
                <Field
                  id="email"
                  label="Email"
                  hint="We’ll only use this to confirm your drive."
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </Card>
          </Stack>
        </Container>
      </section>

      <section id="patterns" className={styles.lightBand} data-surface="light">
        <Container>
          <Heading level={2} visual="titleMd">
            Light surface pattern
          </Heading>
          <Text tone="muted" size="lead" style={{ marginTop: 'var(--space-4)', maxWidth: '36rem' }}>
            Use <code>data-surface=&quot;light&quot;</code> on a section for editorial contrast — similar to alternating
            panels on automotive marketing sites.
          </Text>
          <div style={{ marginTop: 'var(--space-10)' }}>
            <Tabs
              items={[
                {
                  id: 'tech',
                  label: 'Technology',
                  panel: (
                    <Card padding="lg" interactive>
                      <Text>
                        Software-defined patterns: tabs as pill controls, cards that lift on hover, and typography
                        that stays calm at large sizes.
                      </Text>
                      <TextLink
                        href="https://rivian.com/"
                        variant="onLight"
                        style={{ display: 'inline-block', marginTop: 'var(--space-4)' }}
                      >
                        See Rivian.com for reference →
                      </TextLink>
                    </Card>
                  ),
                },
                {
                  id: 'performance',
                  label: 'Performance',
                  panel: (
                    <Card padding="lg">
                      <Text>
                        Tokens use minimal shadows and short motion durations so interactions stay crisp on modest
                        hardware.
                      </Text>
                    </Card>
                  ),
                },
                {
                  id: 'design',
                  label: 'Design',
                  panel: (
                    <Card padding="lg">
                      <Text>
                        Outfit for display and Source Sans 3 for UI copy approximate a premium geometric + humanist
                        pairing without hosting proprietary fonts.
                      </Text>
                    </Card>
                  ),
                },
              ]}
            />
          </div>
          <Stack direction="row" gap={3} style={{ marginTop: 'var(--space-10)', flexWrap: 'wrap' }}>
            <Button variant="primary">Primary on light</Button>
            <Button variant="secondary">Outline</Button>
          </Stack>
        </Container>
      </section>

      <footer className={styles.footer}>
        <Container>
          <Divider style={{ marginBottom: 'var(--space-8)' }} />
          <p className={styles.disclaimer}>
            Adventure DS is an independent UI exercise inspired by public marketing patterns (e.g.{' '}
            <a href="https://rivian.com/">Rivian.com</a>). It is not affiliated with or endorsed by Rivian. Replace
            names, colors, and copy before shipping a production brand.
          </p>
        </Container>
      </footer>
    </div>
  )
}
