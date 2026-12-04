import {NavLink, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useEffect} from 'react';
import {FaShoppingCart, FaHome} from 'react-icons/fa';
import {IoRestaurant} from 'react-icons/io5';
import {CiLogin, CiLogout} from 'react-icons/ci';
import {CgProfile} from 'react-icons/cg';
import {GrAddCircle} from 'react-icons/gr';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <div>
      <nav>
        <ul className="list-none m-0 p-0 overflow-hidden bg-gray-400 flex  *:block *:text-white *:text-center *:p-4 *:decoration-0 *:hover:bg-black">
          <NavLink to="/" className="flex">
            <li className="flex">
              <FaHome size={24} /> &nbsp; Home
            </li>
          </NavLink>
          <NavLink to="/dishes">
            <li className="flex">
              <IoRestaurant size={24} /> &nbsp; Dishes
            </li>
          </NavLink>
          <NavLink to="/cart">
            <li className="flex">
              <FaShoppingCart size={24} /> &nbsp; Shopping Cart
            </li>
          </NavLink>
          {user ? (
            <>
              <NavLink to="/profile">
                <li className="flex">
                  <CgProfile size={24} /> &nbsp; My orders
                </li>
              </NavLink>
              {user.role === 'admin' ? (
                <>
                  <NavLink to="/add">
                    <li className="flex">
                      <GrAddCircle size={24} /> &nbsp; Add dish
                    </li>
                  </NavLink>
                </>
              ) : (
                <></>
              )}
              <NavLink to="/logout">
                <li className="flex">
                  <CiLogout size={24} /> &nbsp; Logout
                </li>
              </NavLink>
            </>
          ) : (
            <NavLink to="/login">
              <li className="flex">
                <CiLogin size={24} /> &nbsp; Login
              </li>
            </NavLink>
          )}
        </ul>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
