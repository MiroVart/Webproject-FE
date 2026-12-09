import {useState, useEffect} from 'react';
import {useOrders, useDishes, useAuthentication} from '../hooks/apiHooks';

const SingleOrder = ({order, role}) => {
  const {singleOrderDetails, modifyOrder} = useOrders();
  const {singleDishDetails} = useDishes();
  const postLogin = useAuthentication();
  const [orderData, setOrderData] = useState([]);
  const [dishesData, setDishesData] = useState([]);

  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        const data = await singleOrderDetails(order.order_id);
        setOrderData(data);
      } catch (error) {
        console.log('Error fetching orderdata: ' + error.message);
      }
    };
    fetchOrderData();
  }, []);

  useEffect(() => {
    const fetchDishData = async () => {
      try {
        const data = await Promise.all(
          orderData.map(async (d) => {
            const dishData = await singleDishDetails(d.dishes_id);
            return {
              ...dishData,
              dish_amount: d.dish_amount,
            };
          }),
        );
        setDishesData(data);
      } catch (error) {
        console.log('Error fetching dish data: ' + error.message);
      }
    };
    if (orderData.length > 0 && dishesData.length === 0) {
      fetchDishData();
    }
  }, [orderData]);

  const doFinished = async () => {
    try {
      let tok = localStorage.getItem('token');

      if (!tok) {
        const user = await postLogin({
          username: 'unregistered',
          password: 'potkukelkka',
        });
        tok = user.token;
      }

      const finishedOrders = await Promise.all(
        orderData.map(async (item) => {
          const orderResult = await modifyOrder(
            item.order_id,
            {finished: 1},
            tok,
          );
          console.log(orderResult);
          return {...item, finished: 1};
        }),
      );

      setOrderData(finishedOrders);
    } catch (error) {
      alert('Finishing order failed: ' + error.message);
    }
  };

  const doPickup = async () => {
    try {
      let tok = localStorage.getItem('token');

      if (!tok) {
        const user = await postLogin({
          username: 'unregistered',
          password: 'potkukelkka',
        });
        tok = user.token;
      }

      const pickedupOrders = await Promise.all(
        orderData.map(async (item) => {
          const orderResult = await modifyOrder(
            item.order_id,
            {pickedup: 1},
            tok,
          );
          console.log(orderResult);
          return {...item, pickedup: 1};
        }),
      );

      setOrderData(pickedupOrders);
    } catch (error) {
      alert('Picking up order failed: ' + error.message);
    }
  };

  let totalPrice = 0;
  dishesData.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  return (
    <div className="p-2">
      <div className="m-2 p-2 text-3xl rounded border border-gray-300">
        Order id: {order.order_id}
        <br /> Customer id: {order.customer_id}
        {dishesData.map((d) => (
          <div key={d.dish_id}>
            {d.dish_name_en} * {d.dish_amount}, {d.price.toFixed(2)} each, dish
            total: {(d.price * d.dish_amount).toFixed(2)}€
          </div>
        ))}
        Total: {totalPrice.toFixed(2)}€
        {role === 'admin' ? (
          orderData[0]?.finished === 0 ? (
            <button
              className="m-4 hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
              onClick={doFinished}
            >
              Finish food for pickup.
            </button>
          ) : orderData[0]?.pickedup === 0 ? (
            <div>Waiting for customer.</div>
          ) : (
            <div>Customer has picked up this order. </div>
          )
        ) : orderData[0]?.finished === 0 ? (
          <div>Waiting for the kitchen to finish the order.</div>
        ) : orderData[0]?.pickedup === 0 ? (
          <button
            className="m-4 hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
            onClick={doPickup}
          >
            Pickup food.
          </button>
        ) : (
          <div>This order has been picked up!</div>
        )}
      </div>
    </div>
  );
};
export default SingleOrder;
