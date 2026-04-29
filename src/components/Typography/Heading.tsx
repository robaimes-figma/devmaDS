import styles from './Heading.module.css'

export type HeadingLevel = 1 | 2 | 3 | 4
export type HeadingVisual = 'display' | 'titleLg' | 'titleMd' | 'titleSm'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel
  visual?: HeadingVisual
  eyebrow?: string
  balance?: boolean
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

const defaultVisual: Record<HeadingLevel, HeadingVisual> = {
  1: 'display',
  2: 'titleLg',
  3: 'titleMd',
  4: 'titleSm',
}

export function Heading({
  level = 2,
  visual,
  eyebrow,
  balance = true,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4'
  const v = visual ?? defaultVisual[level]

  return (
    <div>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <Tag
        className={cx(styles.heading, styles[v], balance && styles.balance, className)}
        {...rest}
      >
        {children}
      </Tag>
    </div>
  )
}
