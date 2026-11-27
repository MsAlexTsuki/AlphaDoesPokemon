import { useEffect, useRef, useState } from "react";

const starters = ["Charmander", "Bulbasaur", "Squirtle"] as const;
const encounters = ["Pidgey", "Rattata", "Pidove", "Sentret"] as const;

type Pokemon = string;
type BattleState = "idle" | "encounter" | "fighting" | "won" | "lost";

const symbols: Record<string, string> = {
  Charmander: "🔥",
  Bulbasaur: "🌿",
  Squirtle: "💧",
  Pidgey: "🪶",
  Rattata: "🐾",
  Pidove: "🕊️",
  Sentret: "🐿️",
};

export default function App() {
  const [starter, setStarter] = useState<Pokemon | null>(null);
  const [collection, setCollection] = useState<Pokemon[]>([]);
  const [enemy, setEnemy] = useState<Pokemon | null>(null);
  const [battle, setBattle] = useState<BattleState>("idle");
  const [playerHp, setPlayerHp] = useState(30);
  const [enemyHp, setEnemyHp] = useState(20);
  const [battleMessage, setBattleMessage] = useState("Choose your first Pokémon to begin your journey.");
  const playerHpRef = useRef(30);
  const enemyHpRef = useRef(20);

  useEffect(() => {
    if (battle !== "fighting") return;

    const timer = window.setInterval(() => {
      const nextEnemyHp = Math.max(0, enemyHpRef.current - 6);
      enemyHpRef.current = nextEnemyHp;
      setEnemyHp(nextEnemyHp);

      if (nextEnemyHp === 0) {
        setBattle("won");
        setBattleMessage(`${enemy} was defeated! ${enemy} joined your team.`);
        if (enemy) setCollection((current) => current.includes(enemy) ? current : [...current, enemy]);
        window.clearInterval(timer);
        return;
      }

      const nextPlayerHp = Math.max(0, playerHpRef.current - 4);
      playerHpRef.current = nextPlayerHp;
      setPlayerHp(nextPlayerHp);

      if (nextPlayerHp === 0) {
        setBattle("lost");
        setBattleMessage(`${starter} ran out of HP. You can try the encounter again.`);
        window.clearInterval(timer);
      } else {
        setBattleMessage(`${starter} and ${enemy} are battling automatically...`);
      }
    }, 850);

    return () => window.clearInterval(timer);
  }, [battle, enemy, starter]);

  function chooseStarter(pokemon: Pokemon) {
    setStarter(pokemon);
    setCollection([pokemon]);
    setBattleMessage(`${pokemon} is ready! Explore the area around Pallet Town to find wild Pokémon.`);
  }

  function explore() {
    if (!starter || battle === "fighting") return;
    const nextEnemy = encounters[Math.floor(Math.random() * encounters.length)];
    setEnemy(nextEnemy);
    playerHpRef.current = 30;
    enemyHpRef.current = 20;
    setPlayerHp(30);
    setEnemyHp(20);
    setBattle("encounter");
    setBattleMessage(`A wild ${nextEnemy} appeared!`);
  }

  function startBattle() {
    if (!starter || !enemy || battle !== "encounter") return;
    playerHpRef.current = 30;
    enemyHpRef.current = 20;
    setPlayerHp(30);
    setEnemyHp(20);
    setBattle("fighting");
    setBattleMessage("Battle started. Your Pokémon are fighting automatically.");
  }

  function resetEncounter() {
    setBattle("idle");
    setEnemy(null);
    setBattleMessage("Ready to explore around Pallet Town again?");
  }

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
        <p className="eyebrow">KANTO REGION · YOUR ADVENTURE BEGINS</p>
        <h1>Welcome to<br /><span>Pallet Town.</span></h1>
        <p className="intro-copy">Start your journey, choose your first Pokémon and explore the nearby area.</p>
      </section>

      {!starter ? (
        <section className="game-panel starter-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">YOUR FIRST PARTNER</p><h2>Choose your starter</h2></div>
            <span className="status-pill"><span /> PALLET TOWN</span>
          </div>
          <p className="section-copy">Professor Oak has three Pokémon for you. Choose one to start your adventure.</p>
          <div className="starter-grid">
            {starters.map((pokemon) => (
              <button className="starter-card" key={pokemon} onClick={() => chooseStarter(pokemon)}>
                <span className="pokemon-symbol">{symbols[pokemon]}</span>
                <strong>{pokemon}</strong>
                <span className="choose-label">Choose Pokémon</span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <>
          <section className="game-panel town-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">CURRENT LOCATION</p><h2>Pallet Town</h2></div>
              <span className="status-pill"><span className="online-dot" /> EXPLORING</span>
            </div>
            <div className="town-scene">
              <div className="town-sun">☀</div>
              <div className="town-house house-one"><span>⌂</span></div>
              <div className="town-house house-two"><span>⌂</span></div>
              <div className="town-path" />
              <div className="town-sign">PALLET TOWN</div>
            </div>
            <div className="location-info">
              <div><strong>Nearby area</strong><span>Wild Pokémon can be found in the grass outside town.</span></div>
              <button type="button" onClick={explore} disabled={battle === "fighting"}>Explore area</button>
            </div>
          </section>

          <section className="game-panel battle-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">BATTLEFIELD</p><h2>Wild encounter</h2></div>
              <span className="status-pill"><span className={battle === "fighting" ? "online-dot" : ""} /> {battle === "fighting" ? "BATTLE IN PROGRESS" : battle === "won" ? "VICTORY" : battle === "lost" ? "DEFEAT" : battle === "encounter" ? "WILD POKÉMON" : "NOT IN BATTLE"}</span>
            </div>
            <div className="battlefield">
              <div className="combatant player-combatant">
                <span className="combatant-symbol">{symbols[starter]}</span>
                <strong>{starter}</strong>
                <span className="hp-track"><span style={{ width: `${(playerHp / 30) * 100}%` }} /></span>
                <small>HP {playerHp}/30</small>
              </div>
              <div className="versus">VS</div>
              <div className="combatant enemy-combatant">
                {enemy ? <><span className="combatant-symbol">{symbols[enemy]}</span><strong>{enemy}</strong><span className="hp-track"><span style={{ width: `${(enemyHp / 20) * 100}%` }} /></span><small>HP {enemyHp}/20</small></> : <><span className="unknown-symbol">?</span><strong>Wild Pokémon</strong><small>Explore to find one</small></>}
              </div>
            </div>
            <p className="battle-message" role="status">{battleMessage}</p>
            <div className="battle-actions">
              {battle === "encounter" && <button type="button" onClick={startBattle}>Start auto battle</button>}
              {(battle === "won" || battle === "lost") && <button type="button" onClick={resetEncounter}>Continue exploring</button>}
              {battle === "idle" && <button type="button" onClick={explore}>Find a wild Pokémon</button>}
              {battle === "fighting" && <span className="auto-note">Your Pokémon are battling automatically...</span>}
            </div>
          </section>

          <section className="game-panel collection-panel">
            <div><p className="eyebrow">YOUR TEAM</p><h2>Pokémon collection <span className="count">{collection.length}</span></h2></div>
            <div className="pokemon-list">
              {collection.map((pokemon) => <div className="pokemon-item" key={pokemon}><span>{symbols[pokemon]}</span><strong>{pokemon}</strong>{pokemon === starter && <small>STARTER</small>}</div>)}
            </div>
          </section>
        </>
      )}

      <footer className="footer"><span>ALPHADOESPOKEMON</span><span>Independent game project · Early development</span></footer>
    </main>
  );
}
