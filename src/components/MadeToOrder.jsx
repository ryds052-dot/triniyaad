import Photo from './Photo.jsx';

const layers = [
  { name: 'Bara', text: 'Soft flatbread, fried golden. Two to a doubles, which is where the name comes from.' },
  { name: 'Channa', text: 'Curried chickpeas, piled on while they are hot.' },
  { name: 'Sauce', text: 'Tamarind chutney, fresh cucumber, and as much pepper as you can handle.' },
];

const MadeToOrder = () => (
  <section className="made" aria-labelledby="made-title">
    <div className="made-photo"><Photo name="dough" alt="Rows of hand-rolled bara dough resting on a steel counter" sizes="(max-width: 860px) 100vw, 50vw" /></div>
    <div className="made-body">
      <h2 id="made-title">First time? Start with doubles.</h2>
      <dl>
        {layers.map((layer) => <div key={layer.name}><dt>{layer.name}</dt><dd>{layer.text}</dd></div>)}
      </dl>
      <blockquote>
        <p>I brought a little piece of Trinidad to Lady Musgrave Road. Everything is made to order, no preservatives, no shortcuts. Come hungry.</p>
        <footer>Misir Ramberran, founder</footer>
      </blockquote>
    </div>
  </section>
);

export default MadeToOrder;
