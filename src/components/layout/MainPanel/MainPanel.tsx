import { GameOptionsPanel, GamePanel } from '../../game'
import { Box, Button, Header } from '../../shared'
import { joinClassNames } from '../../../utils'
import type { MainPanelProps } from './MainPanel.type'
import styles from './MainPanel.module.css'

export function MainPanel({ isSettingsOpen, onOpenSettings }: MainPanelProps) {
  const movedClassName = isSettingsOpen ? styles.panelMoved : ''
  const classNames = joinClassNames(styles.mainPanel, movedClassName)

  return (
    <Box as="main" className={classNames} id="mainPanel">
      <Header headerText="Rock - Paper - Scissors" type="h1">
        <Button className={styles.settingsButton} onClick={onOpenSettings}>
          Settings
        </Button>
      </Header>
      <GameOptionsPanel />
      <GamePanel />
    </Box>
  )
}
