import type { ButtonProps } from './Button.type'
import { joinClassNames } from '../../../utils'
import styles from './Button.module.css'

export function Button({ children, className, type = 'button', ...rest }: ButtonProps) {
  const classNames = joinClassNames(styles.button, className)
  return (
    <button {...rest} type={type} className={classNames}>
      {children}
    </button>
  )
}
