import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';

export type Player = 'X' | 'O' | null;
export type Move = { move: number; player: Exclude<Player, null> };

type GameState = {
  board: Player[];
  xIsNext: boolean;
  winner: Player;
  history: Move[];
  gamesCount: number;
};

type GameActions = {
  handleClick: (index: number) => void;
  resetGame: () => void;
};

type GameContextValue = GameState & GameActions;

const emptyBoard = Array(9).fill(null) as Player[];

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const useGame = (): GameContextValue => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameProvider');
  return ctx;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [board, setBoard] = useState<Player[]>([...emptyBoard]);
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [winner, setWinner] = useState<Player>(null);
  const [history, setHistory] = useState<Move[]>([]);
  const [gamesCount, setGamesCount] = useState<number>(0);

  const lines = useMemo(() => [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ], []);

  const calculateWinner = (b: Player[]): Player => {
    for (const [a, bIdx, c] of lines) {
      if (b[a] && b[a] === b[bIdx] && b[a] === b[c]) return b[a];
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (winner || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';

    setBoard(newBoard);
    setXIsNext(prev => !prev);
    setHistory(prev => [...prev, { move: index, player: newBoard[index] as Exclude<Player, null> }]);

    const newWinner = calculateWinner(newBoard);
    if (newWinner) setWinner(newWinner);
  };

  const resetGame = () => {
    setBoard([...emptyBoard]);
    setXIsNext(true);
    setWinner(null);
    setHistory([]);
    setGamesCount(prev => prev + 1);
  };

  useEffect(() => {
    if (!winner && board.every(Boolean)) {
      setGamesCount(prev => prev + 0);
    }
  }, [board, winner]);

  const value = useMemo(() => ({
    board,
    xIsNext,
    winner,
    history,
    gamesCount,
    handleClick,
    resetGame,
  }), [board, xIsNext, winner, history, gamesCount]);

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};