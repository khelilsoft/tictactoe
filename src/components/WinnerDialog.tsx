import type React from 'react';
import { useGame } from '../context/GameContext';
import { styles } from '../styles/styles';

const WinnerDialog: React.FC = () => {
  const { winner, board, resetGame } = useGame();
  const isDraw = !winner && board.every(Boolean);

  if (!winner && !isDraw) return null;

  return (
    <div style={styles.dialogOverlay}>
      <div style={styles.dialogBox} role="dialog" aria-modal="true">
        <div style={styles.winnerText}>{winner ? `Le gagnant est ${winner}` : 'Égalité'}</div>
        <div style={styles.dialogActions}>
          <button style={styles.replayButton} onClick={resetGame}>Rejouer</button>
        </div>
      </div>
    </div>
  );
};

export default WinnerDialog;
