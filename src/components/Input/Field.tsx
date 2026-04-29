import { forwardRef } from 'react'
import { Input, type InputProps } from './Input'
import styles from './Field.module.css'

export interface FieldProps extends Omit<InputProps, 'id'> {
  id: string
  label: string
  hint?: string
  errorMessage?: string
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { id, label, hint, errorMessage, error, ...inputProps },
  ref,
) {
  const invalid = Boolean(errorMessage) || error

  return (
    <div className={styles.root}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      <Input
        ref={ref}
        id={id}
        error={invalid}
        aria-invalid={invalid}
        aria-describedby={
          [hint && `${id}-hint`, errorMessage && `${id}-error`].filter(Boolean).join(' ') || undefined
        }
        {...inputProps}
      />
      {errorMessage ? (
        <p id={`${id}-error`} className={styles.errorText} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </div>
  )
})
