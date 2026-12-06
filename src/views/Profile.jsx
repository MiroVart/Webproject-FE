import {useEffect, useState} from 'react';
import {useUser, useOrders} from '../hooks/apiHooks';

const Profile = () => {
  const {getUserByToken} = useUser();
  const {myOrders} = useOrders();
  const [user, setUser] = useState({});
  const [orders, setOrders] = useState({});

  useEffect(() => {
    const getUserInfo = async () => {
      const token = localStorage.getItem('token');
      console.log(token);
      if (!token) {
        console.log('token not found');
        return;
      }
      try {
        const user = await getUserByToken(token);
        console.log('profile user', user);
        setUser(user);

        const orderData = await myOrders(user.user_id, token);
        console.log('orderdata: ', orderData);
      } catch (error) {
        console.error(error.message);
      }
    };
    getUserInfo();
  }, []);

  return (
    <div className="bg-gray-900 text-white">
      {/* <button className="bg-black border-white p-5 hover:bg-blue-400 transition">
        Testinappula
      </button> */}
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1>My info</h1>
      </div>
      <ul className="p-4">
        <li>Name: {user.name}</li>
        <li>Username: {user.username}</li>
        <li>Email: {user.email}</li>
        <li>User id: {user.user_id}</li>
      </ul>
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1>My orders</h1>
      </div>
    </div>
  );
};

export default Profile;
