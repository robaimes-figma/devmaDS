import styles from './Stack.module.css'

export type StackDirection = 'row' | 'column'
export type StackGap = 1 | 2 | 3 | 4 | 6 | 8

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: StackDirection
  gap?: StackGap
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

const gapClass: Record<StackGap, string> = {
  1: styles.gap1,
  2: styles.gap2,
  3: styles.gap3,
  4: styles.gap4,
  6: styles.gap6,
  8: styles.gap8,
}

export function Stack({
  direction = 'column',
  gap = 4,
  className,
  ...rest
}: StackProps) {
  return (
    <div
      className={cx(styles.stack, direction === 'row' ? styles.row : styles.column, gapClass[gap], className)}
      {...rest}
    />
  )
}
