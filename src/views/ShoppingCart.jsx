import {useEffect, useState} from 'react';
import {GiTakeMyMoney} from 'react-icons/gi';
import {useOrders, useAuthentication} from '../hooks/apiHooks';

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const {postOrder} = useOrders();
  const postLogin = useAuthentication();
  const token = localStorage.getItem('token');

  const getCurrentCart = () => {
    let currentCart = JSON.parse(localStorage.getItem('cart'));
    if (!currentCart) {
      currentCart = [];
    }
    return currentCart;
  };

  const setCurrentCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  // const findDish = (cart) => {
  //   return cart.find((d) => d.dish_id === dish.dish_id);
  // };

  const getCurrentOrders = () => {
    let currentOrders = JSON.parse(localStorage.getItem('orders'));
    if (!currentOrders) {
      currentOrders = [];
    }
    return currentOrders;
  };

  const setCurrentOrders = (orders) => {
    localStorage.setItem('orders', JSON.stringify(orders));
  };

  useEffect(() => {
    const readStorage = () => {
      setCart(getCurrentCart());
      setOrders(getCurrentOrders());
    };
    readStorage();
  }, []);

  const placeOrder = async () => {
    try {
      let tok = localStorage.getItem('token');
      if (!tok) {
        const user = await postLogin({
          username: 'unregistered',
          password: 'potkukelkka',
        });
        tok = user.token;
      }

      const cartShortened = cart.map((dish) => ({
        dishes_id: dish.dish_id,
        dish_amount: dish.dish_amount,
      }));
      // console.log('Filtered', cartShortened, cart);

      const orderResult = await postOrder(cartShortened, tok);
      console.log(orderResult);
    } catch (error) {
      alert('Placing order failed: ', error);
    }
  };

  let totalPrice = 0;
  cart.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  console.log(cart, totalPrice);
  return (
    <div className="bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1>Your current order</h1>
      </div>
      {cart.length !== 0 ? (
        <div className="p-4">
          {cart.map((d) => (
            <div key={d.dish_id} className="">
              {d.dish_name_en} * {d.dish_amount}, {d.price} each, dish total:{' '}
              {(d.price * d.dish_amount).toFixed(2)}€
            </div>
          ))}
          Total: {totalPrice.toFixed(2)}€
          <button
            className="flex border border-b-8 border-white active:scale-95 transition hover:bg-green-600"
            onClick={placeOrder}
          >
            <GiTakeMyMoney size={24} /> &nbsp; Place order
          </button>
        </div>
      ) : (
        <div>Your shopping cart is empty.</div>
      )}
      {!token ? <div>Unregistered user orders:</div> : <></>}
    </div>
  );
};

export default ShoppingCart;
