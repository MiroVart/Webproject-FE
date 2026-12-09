import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {GiTakeMyMoney} from 'react-icons/gi';
import {useOrders, useAuthentication} from '../hooks/apiHooks';
import SingleOrder from '../components/SingleOrder';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [unregisteredOrders, setUnregisteredOrders] = useState([]);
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

  // const setCurrentCart = (cart) => {
  //   localStorage.setItem('cart', JSON.stringify(cart));
  // };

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
      setUnregisteredOrders(getCurrentOrders());
    };
    readStorage();
  }, []);

  const placeOrder = async () => {
    try {
      let tok = localStorage.getItem('token');
      // let unregOrders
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
      // console.log(orderResult);
      if (!token) {
        let unregOrders = getCurrentOrders();
        unregOrders.push(orderResult.result);
        setCurrentOrders(unregOrders);
        setUnregisteredOrders(unregOrders);
      }
      localStorage.removeItem('cart');
      setCart([]);
    } catch (error) {
      alert('Placing order failed: ' + error.message);
    }
  };

  const buyButton = () => {
    navigate('/dishes');
  };

  let totalPrice = 0;
  cart.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  // console.log('unregistered orders', unregisteredOrders);
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {cart.length !== 0 ? (
        <>
          <div className="text-3xl text-black bg-amber-500 p-2">
            <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
              Your current order
            </h1>
          </div>
          <div className="p-4 flex">
            <div className="p-2 rounded border border-gray-300">
              {cart.map((d) => (
                <div key={d.dish_id} className="">
                  {d.dish_name_en} * {d.dish_amount}, {d.price} each, dish
                  total: {(d.price * d.dish_amount).toFixed(2)}€
                </div>
              ))}
            </div>
            <div className="">
              <button
                className="m-4 flex border border-b-8 border-white active:scale-95 transition hover:bg-green-600"
                onClick={placeOrder}
              >
                <GiTakeMyMoney size={24} /> &nbsp; Place order
              </button>
            </div>
          </div>
        </>
      ) : (
        <div>
          <div className="text-3xl text-black bg-amber-500 p-2">
            <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
              Your shopping cart is empty.
            </h1>
          </div>
          <div className="p-4">
            <button
              className="flex border border-b-8 border-white active:scale-95 transition hover:bg-green-600 p-2"
              onClick={buyButton}
            >
              <GiTakeMyMoney size={24} /> &nbsp; View dishes
            </button>
          </div>
        </div>
      )}
      {!token && unregisteredOrders.length > 0 ? (
        <>
          <div className="text-3xl text-black bg-amber-500 p-2">
            <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
              Unregistered user orders on this device
            </h1>
          </div>
          <div className="p-4">
            {unregisteredOrders.map((order) => (
              <div key={order.order_id}>
                {/* Order id: {order.order_id} */}
                <SingleOrder order={order} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default ShoppingCart;
