import styles from './Card.module.css'

export type CardPadding = 'none' | 'md' | 'lg'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding
  interactive?: boolean
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

const paddingMap: Record<CardPadding, string> = {
  none: styles.paddingNone,
  md: styles.paddingMd,
  lg: styles.paddingLg,
}

export function Card({
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cx(
        styles.card,
        paddingMap[padding],
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
