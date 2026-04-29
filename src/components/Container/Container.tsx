import styles from './Container.module.css'

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  narrow?: boolean
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function Container({ narrow, className, ...rest }: ContainerProps) {
  return <div className={cx(styles.container, narrow && styles.narrow, className)} {...rest} />
}
