import {useState, useEffect} from 'react';
import {useOrders, useDishes} from '../hooks/apiHooks';

const SingleOrder = ({order, role}) => {
  const {singleOrderDetails} = useOrders();
  const {singleDishDetails} = useDishes();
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
    if (orderData.length > 0) {
      fetchDishData();
    }
  }, [orderData]);

  const doFinished = () => {};

  const doPickup = () => {};

  let totalPrice = 0;
  dishesData.forEach((d) => {
    totalPrice += d.price * d.dish_amount;
  });

  console.log(orderData, orderData[0]?.finished);
  // console.log(dishesData);
  // console.log(role);
  return (
    <div className="p-2">
      <div className="m-2 p-2 rounded border border-gray-300">
        Order id: {order.order_id} <br /> Customer id: {order.customer_id}
        {dishesData.map((d) => (
          <div key={d.dish_id}>
            {d.dish_name_en} * {d.dish_amount}, {d.price.toFixed(2)} each, dish
            total: {(d.price * d.dish_amount).toFixed(2)}€
          </div>
        ))}
        Total: {totalPrice.toFixed(2)}€
        {role === 'admin' ? (
          <button
            className="m-4 disabled:bg-gray-400"
            disabled={orderData[0]?.pickedup === 0}
            onClick={doFinished}
          >
            Ready for pickup
          </button>
        ) : (
          <button
            className="m-4 disabled:bg-gray-400"
            disabled={orderData[0]?.finished === 0}
            onClick={doPickup}
          >
            Pickup
          </button>
        )}
      </div>
    </div>
  );
};
export default SingleOrder;
