import {useEffect, useState} from 'react';
import {GiTakeMyMoney} from 'react-icons/gi';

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

  const placeOrder = () => {};

  let totalPrice = 0;
  cart.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  console.log(cart, totalPrice);
  return (
    <>
      {cart.length !== 0 ? (
        <div className="bg-white text-black p-4 content-center">
          <h2>Your current order</h2>
          {cart.map((d) => (
            <div key={d.dish_id} className="content-center">
              {d.dish_name_en} * {d.dish_amount}, unit price: {d.price} <br />
              Total for this dish: {(d.price * d.dish_amount).toFixed(2)}€
            </div>
          ))}
          Total: {totalPrice.toFixed(2)}€
          <button className="flex" onClick={placeOrder}>
            <GiTakeMyMoney size={24} />
            Place order
          </button>
        </div>
      ) : (
        <div>Your shopping cart is empty.</div>
      )}
    </>
  );
};

export default ShoppingCart;
