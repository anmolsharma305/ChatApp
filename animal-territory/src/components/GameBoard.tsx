import type { Board } from '../game/types';
import { Cell } from './Cell';

type Props = {
  board: Board;
  size: number;
  invalidFlash: { row: number; col: number } | null;
  onCellClick: (row: number, col: number) => void;
};

function isThickBorder(
  board: Board,
  row: number,
  col: number,
  dr: number,
  dc: number,
): boolean {
  const size = board.length;
  const nr = row + dr;
  const nc = col + dc;
  if (nr < 0 || nr >= size || nc < 0 || nc >= size) {
    return false;
  }
  return board[row][col].regionId !== board[nr][nc].regionId;
}

export function GameBoard({ board, size, invalidFlash, onCellClick }: Props) {
  return (
    <div className="game-board-wrap">
      <div className="game-board-labels game-board-labels--cols" aria-hidden="true">
        <span className="game-board-labels__corner" />
        {Array.from({ length: size }, (_, i) => (
          <span key={i} className="game-board-labels__col">{i + 1}</span>
        ))}
      </div>
      <div className="game-board-with-rows">
        <div className="game-board-labels game-board-labels--rows" aria-hidden="true">
          {Array.from({ length: size }, (_, i) => (
            <span key={i} className="game-board-labels__row">{i + 1}</span>
          ))}
        </div>
        <div
          className="game-board"
          style={{
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gridTemplateRows: `repeat(${size}, 1fr)`,
          }}
          role="grid"
          aria-label={`${size} by ${size} puzzle board`}
        >
          {board.map((row) =>
            row.map((cell) => {
              const thickTop = isThickBorder(board, cell.row, cell.col, -1, 0);
              const thickLeft = isThickBorder(board, cell.row, cell.col, 0, -1);
              const thickBottom = isThickBorder(board, cell.row, cell.col, 1, 0);
              const thickRight = isThickBorder(board, cell.row, cell.col, 0, 1);
              const borderStyle = {
                borderTopWidth: thickTop ? '3px' : '1px',
                borderLeftWidth: thickLeft ? '3px' : '1px',
                borderBottomWidth: thickBottom ? '3px' : '1px',
                borderRightWidth: thickRight ? '3px' : '1px',
              };
              return (
                <div key={`${cell.row}-${cell.col}`} className="game-board__cell-slot" style={borderStyle}>
                  <Cell
                    cell={cell}
                    isInvalidFlash={
                      invalidFlash?.row === cell.row && invalidFlash?.col === cell.col
                    }
                    onClick={() => onCellClick(cell.row, cell.col)}
                  />
                </div>
              );
            }),
          )}
        </div>
      </div>
    </div>
  );
}
