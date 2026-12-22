import type { HTMLAttributes, ReactNode } from 'react'

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  headerText: string
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  children?: ReactNode
  contentClassName?: string
  headerClassName?: string
}
