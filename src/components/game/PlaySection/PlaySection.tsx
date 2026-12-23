import { Box } from '../../shared/Box'
import { Button } from '../../shared/Button'
import { useGameContext } from '../../../hooks'
import { getWinner } from '../../../game'
import styles from './PlaySection.module.css'

export function PlaySection() {
  const { state, dispatch } = useGameContext()
  const { items, computer, player } = state

  const handleClick = () => {
    dispatch({
      type: 'updateScore',
      payload: {
        result: getWinner({
          computerItemName: computer.item.name,
          playerItemName: player.item.name,
          items,
        }),
      },
    })
  }

  return (
    <Box as="div" className={styles.playSection}>
      <Button className={styles.playButton} onClick={handleClick}>
        Play
      </Button>
    </Box>
  )
}
