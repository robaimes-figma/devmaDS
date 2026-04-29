import styles from './TextLink.module.css'

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Use when link sits on a light `data-surface` section */
  variant?: 'default' | 'onLight'
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function TextLink({ className, variant = 'default', ...rest }: TextLinkProps) {
  return (
    <a
      className={cx(styles.link, variant === 'onLight' && styles.onLight, className)}
      {...rest}
    />
  )
}
