import { createContext } from 'react'
import type { Dispatch, State } from './context.type'

export const GameContext = createContext<{ state: State; dispatch: Dispatch } | undefined>(
  undefined,
)
