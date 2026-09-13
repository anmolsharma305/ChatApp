type Props = {
  message: string | null;
  isComplete: boolean;
};

export function GameStatus({ message, isComplete }: Props) {
  if (isComplete) {
    return (
      <div className="game-status game-status--win" role="status">
        <p className="game-status__title">🎉 Puzzle Solved!</p>
        <p className="game-status__subtitle">All animals found their territory!</p>
      </div>
    );
  }

  if (!message) {
    return null;
  }

  return (
    <div className="game-status game-status--error" role="alert">
      <span aria-hidden="true">❌</span> {message}
    </div>
  );
}
