import './App.css';
import { AnimalSelector } from './components/AnimalSelector';
import { GameBoard } from './components/GameBoard';
import { GameHeader } from './components/GameHeader';
import { GameStatus } from './components/GameStatus';
import { RulesPanel } from './components/RulesPanel';
import { useGameState } from './hooks/useGameState';

function App() {
  const {
    puzzle,
    gameState,
    statusMessage,
    invalidFlash,
    selectAnimal,
    handleCellClick,
    reset,
  } = useGameState();

  return (
    <div className="app">
      <GameHeader
        title="Animal Territory Puzzle"
        puzzleTitle={puzzle.title}
        size={puzzle.size}
      />

      <main className="app__layout">
        <section className="app__board-section" aria-labelledby="board-heading">
          <h2 id="board-heading" className="visually-hidden">Game board</h2>
          <GameBoard
            board={gameState.board}
            size={puzzle.size}
            invalidFlash={invalidFlash}
            onCellClick={handleCellClick}
          />
          <GameStatus message={statusMessage} isComplete={gameState.isComplete} />
        </section>

        <aside className="app__sidebar">
          <AnimalSelector
            selectedAnimal={gameState.selectedAnimal}
            placedAnimals={gameState.placedAnimals}
            onSelect={selectAnimal}
          />
          <RulesPanel />
          <div className="app__actions">
            <button type="button" className="btn btn--secondary" onClick={reset}>
              Reset
            </button>
            <button type="button" className="btn btn--ghost" disabled title="Available in Phase 2">
              Hint
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
