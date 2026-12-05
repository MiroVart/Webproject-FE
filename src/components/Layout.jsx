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
            <NavLink to="/" className="hover:bg-amber-400 hover:text-black p-1">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dishes"
              className="hover:bg-amber-400 hover:text-black p-1"
            >
              Dishes
            </NavLink>
          </li>
          <li className="">
            <NavLink to="/cart">Shopping Cart</NavLink>
          </li>
          {user ? (
            <>
              <li>
                <NavLink
                  to="/profile"
                  className="hover:bg-amber-400 hover:text-black p-1"
                >
                  Profile
                </NavLink>
              </li>
              {user.role === 'admin' ? (
                <>
                  <li>
                    <NavLink
                      to="/add"
                      className="hover:bg-amber-400 hover:text-black p-1"
                    >
                      Add dish
                    </NavLink>
                  </li>
                </>
              ) : (
                <></>
              )}
              <li>
                <NavLink
                  to="/logout"
                  className="hover:bg-amber-400 hover:text-black p-1"
                >
                  Logout
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <NavLink
                to="/login"
                className="hover:bg-amber-400 hover:text-black p-1"
              >
                Login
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
