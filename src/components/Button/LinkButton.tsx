import { forwardRef } from 'react'
import styles from './Button.module.css'
import type { ButtonShape, ButtonSize, ButtonVariant } from './Button'

export interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(
  { variant = 'primary', size = 'md', shape = 'pill', className, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx(styles.button, styles[variant], styles[size], styles[shape], className)}
      {...rest}
    />
  )
})
