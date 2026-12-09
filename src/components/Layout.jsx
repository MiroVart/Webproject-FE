import {NavLink, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';
import {useEffect} from 'react';
import Weather from './Weather';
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
        <ul className="list-none m-0 p-0 overflow-hidden bg-gray-900 *:inline-block *:text-white *:text-center *:p-3 *:decoration-0">
          <li>
            <NavLink
              to="/"
              className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-125 transition"
            >
              <FaHome size={24} /> &nbsp; Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dishes"
              className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-125 transition"
            >
              <IoRestaurant size={24} /> &nbsp; Dishes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/cart"
              className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-125 transition"
            >
              <FaShoppingCart size={24} /> &nbsp; Shopping Cart
            </NavLink>
          </li>
          {user ? (
            <>
              <li>
                <NavLink
                  to="/profile"
                  className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-125 transition"
                >
                  <CgProfile size={24} /> &nbsp;{' '}
                  {user.role === 'admin' ? 'Orders' : 'My orders'}
                </NavLink>
              </li>
              {user.role === 'admin' ? (
                <>
                  <li>
                    <NavLink
                      to="/add"
                      className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-125 transition"
                    >
                      <GrAddCircle size={24} /> &nbsp; Add dish
                    </NavLink>
                  </li>
                </>
              ) : (
                <></>
              )}
              <li>
                <NavLink
                  to="/logout"
                  className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-150 transition"
                >
                  <CiLogout size={24} /> &nbsp; Logout
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <NavLink
                to="/login"
                className="hover:bg-amber-400 hover:text-black p-1 flex active:scale-150 transition"
              >
                <CiLogin size={24} /> &nbsp; Login
              </NavLink>
            </li>
          )}
          <li>
            <Weather />
          </li>
        </ul>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
