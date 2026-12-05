import {useEffect, useState} from 'react';
import {GiTakeMyMoney} from 'react-icons/gi';
import {useOrders} from '../hooks/apiHooks';

const ShoppingCart = () => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const {postOrder} = useOrders();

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
    const token = localStorage.getItem('token');
    const cartShortened = cart.map((dish) => ({
      dishes_id: dish.dish_id,
      dish_amount: dish.dish_amount,
    }));
    // console.log('Filtered', cartShortened, cart);

    const orderResult = await postOrder(cartShortened, token);
    console.log(orderResult);
  };

  let totalPrice = 0;
  cart.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  console.log(cart, totalPrice);
  return (
    <div className="text-2xl text-black bg-amber-500 p-2">
      {cart.length !== 0 ? (
        <div className="bg-white text-black p-4 content-center">
          <h2>Your current order</h2>
          {cart.map((d) => (
            <div key={d.dish_id} className="content-center">
              {d.dish_name_en} * {d.dish_amount}, {d.price} each, dish total:{' '}
              {(d.price * d.dish_amount).toFixed(2)}€
            </div>
          ))}
          Total: {totalPrice.toFixed(2)}€
          <button className="flex" onClick={placeOrder}>
            <GiTakeMyMoney size={24} /> &nbsp; Place order
          </button>
        </div>
      ) : (
        <div>Your shopping cart is empty.</div>
      )}
    </div>
  );
};

export default ShoppingCart;
