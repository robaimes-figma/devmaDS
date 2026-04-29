import styles from './Divider.module.css'

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical'
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function Divider({ orientation = 'horizontal', className, ...rest }: DividerProps) {
  return (
    <hr
      className={cx(styles.rule, orientation === 'vertical' && styles.vertical, className)}
      aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
      {...rest}
    />
  )
}
