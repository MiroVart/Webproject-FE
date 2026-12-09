import {useEffect, useState} from 'react';
import {useUser} from '../hooks/apiHooks';
import MyOrders from '../components/MyOrders';
import AdminPanel from '../components/AdminPanel';

const Profile = () => {
  const {getUserByToken} = useUser();
  const [user, setUser] = useState({});
  // const [orders, setOrders] = useState({});

  useEffect(() => {
    const getUserInfo = async () => {
      const token = localStorage.getItem('token');
      // console.log(token);
      if (!token) {
        console.log('token not found');
        return;
      }
      try {
        const user = await getUserByToken(token);
        // console.log('profile user', user);
        setUser(user);
      } catch (error) {
        console.error(error.message);
      }
    };
    getUserInfo();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
          My info
        </h1>
      </div>
      <ul className="p-4">
        <li>Name: {user.name}</li>
        <li>Username: {user.username}</li>
        <li>Email: {user.email}</li>
        <li>Role: {user.role}</li>
      </ul>

      <div className="text-3xl text-black bg-amber-500">
        {user.role === 'admin' ? <AdminPanel /> : <MyOrders user={user} />}
      </div>
    </div>
  );
};

export default Profile;
