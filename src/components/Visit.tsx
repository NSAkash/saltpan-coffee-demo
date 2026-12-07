import { Logo } from './Header';

const HOURS = [
  ['Tuesday to Friday', '7:30 to 14:00'],
  ['Saturday', '8:00 to 13:00'],
  ['Sunday and Monday', 'Closed, we are roasting'],
];

export function Visit() {
  return (
    <>
      <section className="visit" id="visit" aria-labelledby="visit-title">
        <div>
          <h2 id="visit-title">Come and smell the roaster</h2>
          <p className="lede">
            The roastery sits a short walk from the salt pans. Have a coffee at the bar, watch a batch drop and take a bag home.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#beans">
              Order beans
            </a>
            <a className="btn btn-ghost" href="mailto:hello@saltpan.example">
              Email the roastery
            </a>
          </div>
        </div>
        <dl className="hours">
          {HOURS.map(([d, h]) => (
            <div key={d}>
              <dt>{d}</dt>
              <dd>{h}</dd>
            </div>
          ))}
          <div>
            <dt>Where</dt>
            <dd>Marsalforn, Gozo</dd>
          </div>
        </dl>
      </section>
      <footer className="site-footer">
        <Logo />
        <p>
          Saltpan Coffee Roasters is a fictional business. This website is a design demo by Nazmus Sakib Akash, and no orders are
          taken.
        </p>
      </footer>
    </>
  );
}
