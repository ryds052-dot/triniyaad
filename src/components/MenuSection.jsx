import { useEffect, useRef, useState } from 'react';
import Photo from './Photo.jsx';
import { menuGroups, money, peppers, sauces } from '../data/menu.js';
import { scrollToSection } from '../utils/navigation.js';

const Dish = ({ item, cart, onLook }) => {
  const line = cart.lines[item.id];
  const qty = line?.qty || 0;
  const picked = line?.sauces || [];
  const toggleSauce = (sauce) => cart.setOptions(item.id, 'sauces', picked.includes(sauce) ? picked.filter((entry) => entry !== sauce) : [...picked, sauce]);

  return (
    <li className={qty ? 'dish in-tray' : 'dish'} onPointerEnter={onLook} onFocus={onLook}>
      <div className="dish-row">
        <div className="dish-text">
          <h4>{item.name}{item.tags.map((tag) => <small key={tag}>{tag}</small>)}</h4>
          <p>{item.description}</p>
        </div>
        <strong className="dish-price">{money(item.price)}</strong>
        {qty === 0 ? (
          <button type="button" className="dish-add" onClick={() => cart.bump(item.id, 1)} aria-label={`Add ${item.name} to your tray`}>Add</button>
        ) : (
          <div className="stepper" role="group" aria-label={`${item.name} quantity`}>
            <button type="button" onClick={() => cart.bump(item.id, -1)} aria-label={`One fewer ${item.name}`}>−</button>
            <output aria-live="polite" key={qty}>{qty}</output>
            <button type="button" onClick={() => cart.bump(item.id, 1)} aria-label={`One more ${item.name}`}>+</button>
          </div>
        )}
      </div>
      {qty > 0 && item.options && (
        <div className="dish-options">
          <div role="group" aria-label={`Pepper level for ${item.name}`}>
            <span>Pepper</span>
            {peppers.map((level) => (
              <button type="button" key={level} aria-pressed={line.pepper === level} aria-label={level} onClick={() => cart.setOptions(item.id, 'pepper', line.pepper === level ? '' : level)}>{level.replace(' Pepper', '')}</button>
            ))}
          </div>
          <div role="group" aria-label={`Extra sauce for ${item.name}`}>
            <span>Sauce</span>
            {sauces.map((sauce) => (
              <button type="button" key={sauce} aria-pressed={picked.includes(sauce)} onClick={() => toggleSauce(sauce)}>{sauce}</button>
            ))}
          </div>
        </div>
      )}
    </li>
  );
};

const Group = ({ group, cart }) => {
  const [look, setLook] = useState(group.photos[0].name);
  return (
    <section className={`group group-${group.tone}`} id={group.id} aria-labelledby={`${group.id}-title`}>
      <div className="group-photo">
        {group.photos.map((photo) => (
          <Photo key={photo.name} name={photo.name} alt={photo.alt} className={photo.name === look ? 'is-on' : ''} sizes="(max-width: 860px) 100vw, 42vw" />
        ))}
      </div>
      <div className="group-body">
        <h3 id={`${group.id}-title`}>{group.label}</h3>
        <p className="group-about">{group.description}</p>
        <ul className="dishes">
          {group.items.map((item) => (
            <Dish key={item.id} item={item} cart={cart} onLook={() => item.photo && setLook(item.photo)} />
          ))}
        </ul>
      </div>
    </section>
  );
};

const MenuSection = ({ cart }) => {
  const [active, setActive] = useState(menuGroups[0].id);
  const board = useRef(null);
  const tabs = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-30% 0px -65%' });
    menuGroups.forEach((group) => observer.observe(document.getElementById(group.id)));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Keep the current tab in view on phones without moving the page itself.
    const row = tabs.current;
    const tab = row.querySelector('[aria-current]');
    if (tab) row.scrollTo({ left: tab.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);

  return (
    <section id="menu" className="menu" aria-labelledby="menu-title">
      <div className="menu-head">
        <h2 id="menu-title">The board</h2>
        <p>Add what you want, pick your pepper, and send the order to the kitchen on WhatsApp. Prices in JMD.</p>
        <button type="button" className="btn btn-line" onClick={() => board.current.showModal()}>See the painted board</button>
      </div>

      <nav className="menu-tabs" aria-label="Menu categories" ref={tabs}>
        {menuGroups.map((group) => (
          <button key={group.id} type="button" aria-current={active === group.id ? 'true' : undefined} onClick={() => scrollToSection(group.id)}>{group.label}</button>
        ))}
      </nav>

      {menuGroups.map((group) => <Group key={group.id} group={group} cart={cart} />)}

      <dialog className="board" ref={board} aria-label="The painted menu board" onClick={(event) => { if (event.target === board.current) board.current.close(); }}>
        <Photo name="board" alt="The hand-painted Trini-Yaad menu board outside the Dubwise courtyard" sizes="90vw" />
        <button type="button" className="btn btn-gold" onClick={() => board.current.close()}>Close</button>
      </dialog>
    </section>
  );
};

export default MenuSection;
