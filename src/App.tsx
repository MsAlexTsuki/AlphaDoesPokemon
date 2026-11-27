const slots = Array.from({ length: 9 }, (_, index) => index);

export default function App() {
  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="AlphaDoesPokemon home">
          <span className="brand-mark">A</span>
          <span>ALPHA<span className="brand-accent">DOES</span>POKEMON</span>
        </a>
        <span className="build-label">EARLY DEVELOPMENT</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR ADVENTURE STARTS HERE</p>
        <h1>Build your team.<br /><span>Enter the arena.</span></h1>
        <p className="intro-copy">
          Collect Pokémon, prepare your formation and take on automated battles.
        </p>
      </section>

      <section className="game-panel" aria-labelledby="arena-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">BATTLE AREA</p>
            <h2 id="arena-title">Your battlefield</h2>
          </div>
          <span className="status-pill"><span /> NOT IN BATTLE</span>
        </div>

        <div className="battlefield" aria-label="Empty 3 by 3 battlefield">
          {slots.map((slot) => (
            <div className="battle-slot" key={slot}>
              <span className="slot-plus">+</span>
              <span className="slot-label">EMPTY</span>
            </div>
          ))}
        </div>

        <div className="arena-footer">
          <p>Choose Pokémon from your collection to prepare your team.</p>
          <button type="button" disabled>Start battle</button>
        </div>
      </section>

      <section className="collection-panel">
        <div>
          <p className="eyebrow">YOUR TEAM</p>
          <h2>Pokémon collection</h2>
        </div>
        <div className="empty-collection">
          <span className="collection-icon">✦</span>
          <p>Your collection is empty.</p>
          <span>Pokémon you obtain will appear here.</span>
        </div>
      </section>

      <footer className="footer">
        <span>ALPHADOESPOKEMON</span>
        <span>Independent game project · Early development</span>
      </footer>
    </main>
  );
}
