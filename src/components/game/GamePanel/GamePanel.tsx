import { Box } from '../../shared/Box'
import { Header } from '../../shared/Header'
import { PlaySection } from '../PlaySection'
import { useGameContext } from '../../../hooks'
import styles from './GamePanel.module.css'

export function GamePanel() {
  const { state } = useGameContext()
  const score = `Score ${state.player.score} / ${state.computer.score}`

  return (
    <Box as="section" className={styles.gamePanel}>
      <Header headerText={score} type="h2" />
      <Box className={styles.battleSpace} as="div">
        <Box as="span" className={styles.optionBox}>
          {state.player.item.name}
        </Box>
        <Box as="span" className={styles.vs}>
          VS
        </Box>
        <Box as="span" className={styles.optionBox}>
          {state.computer.item.name}
        </Box>
      </Box>
      <PlaySection />
    </Box>
  )
}
