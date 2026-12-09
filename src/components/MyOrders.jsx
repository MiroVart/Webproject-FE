import {useState, useEffect} from 'react';
import {useOrders} from '../hooks/apiHooks';
import SingleOrder from './SingleOrder';

const MyOrders = ({user}) => {
  const [orders, setOrders] = useState([]);
  const {myOrders} = useOrders();

  useEffect(() => {
    const getOrderInfo = async () => {
      const token = localStorage.getItem('token');
      // console.log(token);
      if (!token) {
        // console.log('token not found');
        return;
      }
      try {
        const orderData = await myOrders(user.user_id, token);
        // console.log('orderdata: ', orderData);
        let filteredOrderData = [];
        orderData.forEach((order) => {
          if (!filteredOrderData.find((o) => order.order_id === o.order_id)) {
            filteredOrderData.push(order);
          }
        });
        setOrders(filteredOrderData);
      } catch (error) {
        console.error(error.message);
      }
    };
    getOrderInfo();
  }, []);

  console.log(orders);
  return (
    <div className="bg-gray-900 text-white">
      {orders.length > 0 ? (
        <>
          <div className="text-3xl text-black bg-amber-500 p-2">
            <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
              My orders
            </h1>
          </div>
          <div className="p-4">
            {orders.map((order) => (
              <SingleOrder order={order} key={order.order_id} role={'user'} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="text-3xl text-black bg-amber-500 p-2">
            <h1>You don't have any orders yet</h1>
          </div>
        </>
      )}
    </div>
  );
};

export default MyOrders;
