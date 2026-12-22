import type { ListProps, ListItemProps } from './List.type'
import { joinClassNames } from '../../../utils'
import styles from './List.module.css'

export function List({ children, className, ...rest }: ListProps) {
  const classNames = joinClassNames(styles.list, className)
  return (
    <ul {...rest} className={classNames}>
      {children}
    </ul>
  )
}

function ListItem({ children, className, ...rest }: ListItemProps) {
  const classNames = joinClassNames(styles.listItem, className)
  return (
    <li {...rest} className={classNames}>
      {children}
    </li>
  )
}

List.Item = ListItem
