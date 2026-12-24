import { Button } from '../../shared/Button'
import { useGameContext } from '../../../context'
import { computeHmac, hmacToHex } from '../../../game'
import { GAME_ERRORS } from '../../../constants'
import type { OptionButtonProps } from './OptionButton.type'
import styles from './OptionButton.module.css'

export function OptionButton({ children, item }: OptionButtonProps) {
  const { state, dispatch } = useGameContext()

  const handleClick = async () => {
    const round = state.preparedRound

    if (state.phase !== 'ready' || !round) {
      return
    }

    dispatch({
      type: 'selectPlayerItem',
      payload: {
        item,
      },
    })

    try {
      const actualCommitment = hmacToHex(await computeHmac(round.key, round.computerItem))
      const isCommitmentValid = actualCommitment === round.commitment

      if (!isCommitmentValid) {
        throw new Error(GAME_ERRORS.verificationFailed)
      }

      dispatch({
        type: 'calculateWinner',
      })
    } catch (error) {
      dispatch({
        type: 'validationFailed',
        payload: {
          message: (error as Error).message,
        },
      })
    }
  }

  return (
    <Button
      className={styles.optionButton}
      disabled={state.phase !== 'ready'}
      onClick={handleClick}
    >
      {children}
    </Button>
  )
}
