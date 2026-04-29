import styles from './Text.module.css'

export type TextTone = 'default' | 'muted'
export type TextSize = 'body' | 'lead' | 'sm' | 'caption'

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: 'p' | 'span' | 'div'
  size?: TextSize
  tone?: TextTone
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

const sizeClass: Record<TextSize, string> = {
  body: styles.body,
  lead: styles.lead,
  sm: styles.sm,
  caption: styles.caption,
}

export function Text({
  as: Tag = 'p',
  size = 'body',
  tone = 'default',
  className,
  ...rest
}: TextProps) {
  return (
    <Tag
      className={cx(styles.text, sizeClass[size], tone === 'muted' && styles.muted, className)}
      {...rest}
    />
  )
}
