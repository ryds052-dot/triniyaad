import { lazy, Suspense, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MenuSection from './components/MenuSection.jsx';
import AddToast from './components/AddToast.jsx';
import { useCart } from './hooks/useCart.js';
import { money } from './data/menu.js';

const SoundSystem = lazy(() => import('./components/SoundSystem.jsx'));
const MadeToOrder = lazy(() => import('./components/MadeToOrder.jsx'));
const GuestLove = lazy(() => import('./components/GuestLove.jsx'));
const CourtyardVibe = lazy(() => import('./components/CourtyardVibe.jsx'));
const VisitUs = lazy(() => import('./components/VisitUs.jsx'));
const Footer = lazy(() => import('./components/Footer.jsx'));
const CartDrawer = lazy(() => import('./components/CartDrawer.jsx'));

const App = () => {
  const cart = useCart();

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#menu">Skip to menu</a>
      <Navbar cartCount={cart.count} onOpenCart={() => cart.setOpen(true)} />
      <main>
        <Hero cart={cart} />
        <MenuSection cart={cart} />
        <Suspense fallback={<div className="loading" aria-hidden="true" />}>
          <SoundSystem cart={cart} />
          <MadeToOrder />
          <GuestLove />
          <CourtyardVibe />
          <VisitUs />
        </Suspense>
      </main>
      <Suspense fallback={null}><Footer /></Suspense>

      <AddToast cart={cart} />
      {cart.count > 0 && (
        <button type="button" className="dock" onClick={() => cart.setOpen(true)}>
          <span>{cart.count} {cart.count === 1 ? 'item' : 'items'}</span>
          <b>Check out</b>
          <span>{money(cart.subtotal)} JMD</span>
        </button>
      )}
      {cart.open && <Suspense fallback={null}><CartDrawer cart={cart} /></Suspense>}
    </>
  );
};

export default App;
