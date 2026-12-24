import type { GameResult, Item, PlayerInfo } from '../types'

export type PreparedRound = {
  computerItem: Item
  commitment: string
  key: string
}

export type Action =
  | {
      type: 'calculateWinner'
    }
  | {
      type: 'roundPrepared'
      payload: {
        round: PreparedRound
      }
    }
  | {
      type: 'selectPlayerItem'
      payload: {
        item: Item
      }
    }
  | {
      type: 'updateItems'
      payload: {
        updatedItems: Item[]
      }
    }
  | {
      type: 'validationFailed'
      payload: {
        message: string
      }
    }
  | {
      type: 'dismissError'
    }

export type Dispatch = (action: Action) => void

export type State = {
  items: Item[]
  player: PlayerInfo
  computer: PlayerInfo
  phase: 'pending' | 'ready' | 'error'
  preparedRound: PreparedRound | null
  result: GameResult | null
  error: string | null
}
