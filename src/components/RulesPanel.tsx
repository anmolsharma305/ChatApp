export function RulesPanel() {
  return (
    <section className="rules-panel">
      <h2 className="panel-title">Rules</h2>
      <ul className="rules-panel__list">
        <li>Each animal appears exactly once on the board.</li>
        <li>No two animals share a row, column, or territory region.</li>
        <li>Animals cannot be placed in cells touching another animal (including diagonals).</li>
        <li>Blocked cells (✕) cannot receive animals.</li>
      </ul>
    </section>
  );
}
