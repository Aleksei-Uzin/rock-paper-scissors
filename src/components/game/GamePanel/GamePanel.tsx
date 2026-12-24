import { Box } from '../../shared/Box'
import { Header } from '../../shared/Header'
import { Button } from '../../shared/Button'
import { useGameContext } from '../../../context'
import styles from './GamePanel.module.css'

export function GamePanel() {
  const { state, dispatch } = useGameContext()
  const score = `Score ${state.player.score} / ${state.computer.score}`
  const resultText =
    state.result === 'player' ? 'You win!' : state.result === 'computer' ? 'You lose!' : 'Draw'

  return (
    <Box as="section" className={styles.gamePanel}>
      <Header headerText={score} type="h2" />
      {state.error ? (
        <Header className={styles.errorMessage} headerText={state.error} type="h3">
          <Button
            className={styles.dismissErrorButton}
            onClick={() => dispatch({ type: 'dismissError' })}
          >
            Dismiss
          </Button>
        </Header>
      ) : (
        <Header
          className={styles.resultContent}
          headerText={state.result ? resultText : ''}
          type="h3"
        />
      )}
      <Box className={styles.battleSpace} as="div">
        <Box as="span" className={styles.optionBox}>
          {state.player.item?.name}
        </Box>
        <Box as="span" className={styles.vs}>
          VS
        </Box>
        <Box as="span" className={styles.optionBox}>
          {state.computer.item?.name}
        </Box>
      </Box>
    </Box>
  )
}
