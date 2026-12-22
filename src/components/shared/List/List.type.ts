import type { HTMLAttributes, ReactNode } from 'react'

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode
}

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  children: ReactNode
}
