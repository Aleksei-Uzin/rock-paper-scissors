import { useEffect, useReducer, type ReactNode } from 'react'
import { computeHmac, hmacToHex } from '../game'
import { generateHmacKey, getRandomItem } from '../game'
import { gameReducer } from './gameReducer'
import { GameContext } from './GameContext'
import { ITEMS } from '../constants'

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, {
    items: ITEMS,
    player: {
      item: null,
      score: 0,
    },
    computer: {
      item: null,
      score: 0,
    },
    phase: 'pending',
    preparedRound: null,
    result: null,
    error: null,
  })

  useEffect(() => {
    if (state.phase !== 'pending') {
      return
    }

    const prepareRound = async () => {
      const computerItem = getRandomItem(state.items)
      const key = generateHmacKey()
      const commitment = hmacToHex(await computeHmac(key, computerItem))
      dispatch({
        type: 'roundPrepared',
        payload: {
          round: {
            computerItem,
            commitment,
            key,
          },
        },
      })
    }

    prepareRound()
  }, [state.items, state.phase])

  const value = { state, dispatch }

  return <GameContext value={value}>{children}</GameContext>
}
