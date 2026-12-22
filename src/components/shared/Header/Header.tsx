import { createElement } from 'react'
import type { HeaderProps } from './Header.type'
import { joinClassNames } from '../../../utils'
import styles from './Header.module.css'

export function Header({
  headerText,
  type,
  children,
  contentClassName,
  headerClassName,
  className,
  ...rest
}: HeaderProps) {
  const headerContent = createElement(type, { className: contentClassName }, headerText)
  const classNames = joinClassNames(styles.header, headerClassName, className)

  return (
    <header {...rest} className={classNames}>
      {headerContent}
      {children}
    </header>
  )
}
