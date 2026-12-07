import {useState, useEffect} from 'react';
import {useOrders, useDishes} from '../hooks/apiHooks';

const SingleOrder = ({order}) => {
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

  console.log(orderData, dishesData);
  return (
    // <dialog open onClick={() => setItem(null)}>
    //   <h3>{item.title}</h3>
    //   {item.media_type.startsWith('image') ? (
    //     <img src={item.filename} alt={item.description} />
    //   ) : (
    //     <video controls>
    //       <source src={item.filename} />
    //     </video>
    //   )}
    // </dialog>
    <div>
      {dishesData.map((d) => (
        <div key={d.dish_id}>
          {d.dish_name_en} * {d.dish_amount}, {d.price.toFixed(2)} each, dish
          total: {(d.price * d.dish_amount).toFixed(2)}€
        </div>
      ))}
    </div>
  );
};
export default SingleOrder;
