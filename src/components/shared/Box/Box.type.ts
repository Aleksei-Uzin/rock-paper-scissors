import type { HTMLAttributes } from 'react'

export type BoxTag = 'main' | 'section' | 'aside' | 'div' | 'span'

export interface BoxProps extends HTMLAttributes<HTMLElement> {
  as: BoxTag
}
