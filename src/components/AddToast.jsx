import { useEffect, useRef, useState } from 'react';

const AddToast = ({ cart }) => {
  const [name, setName] = useState('');
  const seen = useRef(cart.lastAdded);

  useEffect(() => {
    if (!cart.lastAdded || cart.lastAdded === seen.current) return;
    seen.current = cart.lastAdded;
    setName(cart.lastAdded.name);
    if (navigator.vibrate) navigator.vibrate(14);
    const timer = setTimeout(() => setName(''), 3000);
    return () => clearTimeout(timer);
  }, [cart.lastAdded]);

  return (
    <div className={name ? 'toast is-on' : 'toast'} role="status">
      {name && <><b>{name}</b> added. {cart.count} in your tray.</>}
    </div>
  );
};

export default AddToast;
