type Props = {
  title: string;
  puzzleTitle: string;
  size: number;
};

export function GameHeader({ title, puzzleTitle, size }: Props) {
  return (
    <header className="game-header">
      <h1 className="game-header__title">
        <span className="game-header__paw" aria-hidden="true">🐾</span>
        {title}
      </h1>
      <p className="game-header__meta">
        {puzzleTitle} · {size} × {size}
      </p>
    </header>
  );
}
