import { createElement } from 'react'
import type { BoxProps } from './Box.type'
import { joinClassNames } from '../../../utils'
import styles from './Box.module.css'

export function Box({ as, className, ...rest }: BoxProps) {
  const classNames = joinClassNames(styles.box, className)
  return createElement(as, { ...rest, className: classNames })
}
