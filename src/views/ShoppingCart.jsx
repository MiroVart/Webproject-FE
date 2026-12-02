import {useEffect, useState} from 'react';

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);

  const getCurrentCart = () => {
    let currentCart = JSON.parse(localStorage.getItem('cart'));
    if (!currentCart) {
      currentCart = [];
    }
    return currentCart;
  };

  useEffect(() => {
    const readStorage = () => {
      setCart(getCurrentCart());
    };
    readStorage();
  }, []);

  console.log(cart);
  return (
    <>
      <h2>ShoppingCart</h2>
      {cart.length !== 0 ? (
        cart.map((d) => (
          <div key={d.dish_id}>
            Dish_id: {d.dish_id} Dish amount: {d.amount}
          </div>
        ))
      ) : (
        <div>Your shopping cart is empty.</div>
      )}
    </>
  );
};

export default ShoppingCart;
