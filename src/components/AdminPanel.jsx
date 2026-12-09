import {useOrders} from '../hooks/apiHooks';
import {useState} from 'react';
import SingleOrder from './SingleOrder';

const AdminPanel = () => {
  const {ordersArray} = useOrders();
  const [orders, setOrders] = useState([]);

  let filteredOrderData = [];
  ordersArray.forEach((order) => {
    if (!filteredOrderData.find((o) => order.order_id === o.order_id)) {
      filteredOrderData.push(order);
    }
  });
  console.log(filteredOrderData);
  return (
    <div>
      <h1 className="p-2">AdminPanel</h1>
      <div className="text-3xl text-white bg-gray-900">
        {filteredOrderData.map((order) => (
          <SingleOrder order={order} key={order.order_id} role={'admin'} />
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
