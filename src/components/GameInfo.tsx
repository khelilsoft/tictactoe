import React, { useMemo } from 'react';
import { useGame } from '../context/GameContext';
import { styles } from '../styles/styles';

const GameInfo: React.FC = () => {
  const { winner, board, xIsNext, resetGame, history, gamesCount } = useGame();

  const status = useMemo(() => {
    if (winner === 'X' || winner === 'O') return `Gagnant : ${winner}`;
    if (board.every(Boolean) && !winner) return 'Égalité';
    return `Joueur suivant : ${xIsNext ? 'X' : 'O'}`;
  }, [winner, board, xIsNext]);

  return (
    <div style={styles.panel}>
      <div style={styles.status}>{status}</div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={resetGame} style={styles.button}>Recommencer</button>
        <div style={styles.info}>Parties : {gamesCount}</div>
      </div>

      <div style={styles.historyTitle}>Historique des coups</div>
      <ul style={styles.historyList}>
        {history.length === 0 && <li style={styles.historyItem}>Aucun coup</li>}
        {history.map((h, idx) => (
          <li key={idx} style={styles.historyItem}>
            {idx + 1}. Joueur {h.player} → case {h.move + 1}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GameInfo;