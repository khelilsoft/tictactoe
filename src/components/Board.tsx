import React from 'react';
import Square from './Square';
import { useGame } from '../context/GameContext';
import { styles } from '../styles/styles';

const Board: React.FC = () => {
  const { board, handleClick } = useGame();

  return (
    <div style={styles.board}>
      {board.map((value, i) => (
        <Square key={i} value={value} onClick={() => handleClick(i)} />
      ))}
    </div>
  );
};

export default Board;