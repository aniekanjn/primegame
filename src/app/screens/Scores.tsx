import { Link } from 'react-router';
import { GAMES } from '../../games/registry';
import { gameData, totals, useData } from '../store/store';
import { mascot } from '../shell/ui';

export function Scores() {
  const d = useData();
  const t = totals(d);

  if (t.played === 0) {
    return (
      <div className="screen tabbed-screen">
        <h1 className="page-h">Your scores</h1>
        <p className="page-p">Every game you play, in one place.</p>
        <div className="empty">
          <span className="empty-mascot" aria-hidden="true"><img className="a-float8" src={mascot()} alt="" /></span>
          <h2>No scores yet</h2>
          <p>Play a game and your scores will show up here.</p>
          <Link to="/" className="btn btn-primary plain" style={{ marginTop: 18 }}>Go to games</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="screen tabbed-screen">
      <h1 className="page-h">Your scores</h1>
      <p className="page-p">Every game you play, in one place.</p>

      <div className="totals-card">
        <img className="a-jump" src={mascot('win')} alt="" aria-hidden="true" />
        <dl className="totals">
          <div><dt>Played</dt><dd>{t.played}</dd></div>
          <div><dt>Won</dt><dd>{t.won}</dd></div>
          <div><dt>Win streak</dt><dd>{t.streak}</dd></div>
        </dl>
      </div>

      <div className="stack" style={{ marginTop: 12 }}>
        {GAMES.map((g) => {
          const tiles = g.scoreTiles(gameData(d, g.id).scores);
          return (
            <section key={g.id} className="card score-card" aria-labelledby={`sc-${g.id}`}>
              <div className="sc-head">
                <g.Icon size={48} />
                <div className="grow" style={{ minWidth: 0 }}>
                  <h2 id={`sc-${g.id}`} className="sc-name">{g.name}</h2>
                  <p className="sc-tag">{g.shortTagline}</p>
                </div>
                <Link to={`/play/${g.id}`} state={{ from: '/scores' }} className="pill-btn" aria-label={`Play ${g.name}`}>PLAY</Link>
              </div>
              <dl className="tiles">
                {tiles.map((tile) => (
                  <div key={tile.label} className="tile-stat">
                    <dt>{tile.label}</dt>
                    <dd>{tile.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}
      </div>
      <p className="foot">Scores stay on this phone. New games add their scores here.</p>
    </div>
  );
}
