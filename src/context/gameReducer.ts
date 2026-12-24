import { produce } from 'immer'
import { getWinner } from '../game'
import type { Action, State } from './context.type'

export function gameReducer(state: State, action: Action) {
  switch (action.type) {
    case 'calculateWinner': {
      const { items, preparedRound } = state
      const playerItem = state.player.item

      if (state.phase !== 'ready' || !preparedRound || !playerItem) {
        return state
      }

      const result = getWinner({
        playerItemId: playerItem.id,
        computerItemId: preparedRound.computerItem.id,
        items,
      })

      return produce(state, draftState => {
        draftState.computer.item = preparedRound.computerItem
        draftState.result = result
        draftState.phase = 'pending'

        if (result !== 'draw') {
          draftState[result].score += 1
        }
      })
    }
    case 'roundPrepared': {
      const { round } = action.payload

      return produce(state, draftState => {
        draftState.preparedRound = round
        draftState.phase = 'ready'
        draftState.error = null
      })
    }
    case 'selectPlayerItem': {
      if (state.phase !== 'ready') {
        return state
      }

      const { item } = action.payload

      return produce(state, draftState => {
        draftState.player.item = item
      })
    }
    case 'updateItems': {
      const { updatedItems } = action.payload

      return produce(state, draftState => {
        draftState.items = updatedItems
        draftState.phase = 'pending'
        draftState.preparedRound = null
      })
    }
    case 'validationFailed': {
      return produce(state, draftState => {
        draftState.phase = 'error'
        draftState.error = action.payload.message
      })
    }
    default: {
      // @ts-expect-error - fallback handles only an impossible runtime action.
      console.warn(`Unhandled action type ${action.type}`)
      return state
    }
  }
}
