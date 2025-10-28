import { GameProvider } from './context/GameContext';
import Board from './components/Board';
import WinnerDialog from './components/WinnerDialog';
import { styles } from './styles/styles';


export default function App() {
  return (
    <GameProvider>
      <div style={styles.app}>
        <h1 style={styles.title}>Tic Tac Toe</h1>


        <div style={styles.container}>
          <Board />
          <WinnerDialog />
        </div>


      </div>
    </GameProvider>
  );
}