const RESTAURANT_FILE_UPLOAD = import.meta.env.VITE_RESTAURANT_FILE_UPLOAD;
import {useState, useEffect} from 'react';
import {FaMinus, FaPlus, FaTrash, FaPencilAlt} from 'react-icons/fa';
//import {useDishes} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';
import {NavLink} from 'react-router';
//import {useNavigate} from 'react-router';

const Dish = ({dish, setDish}) => {
  const [amount, setAmount] = useState(0);
  const {user} = useUserContext();
  //const {deleteDish} = useDishes();
  //const navigate = useNavigate();
  const today = new Date()
    .toLocaleDateString('en-US', {weekday: 'short'})
    .toLowerCase();

  const getCurrentCart = () => {
    let currentCart = JSON.parse(localStorage.getItem('cart'));
    if (!currentCart) {
      currentCart = [];
    }
    return currentCart;
  };

  const setCurrentCart = (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  const findDish = (cart) => {
    return cart.find((d) => d.dish_id === dish.dish_id);
  };

  useEffect(() => {
    const readStorage = () => {
      const currentCart = getCurrentCart();
      const dishInCart = findDish(currentCart);
      if (dishInCart) {
        setAmount(dishInCart.dish_amount);
      }
    };
    readStorage();
  }, []);

  const addToCart = () => {
    const oldCart = getCurrentCart();
    const dishInCart = findDish(oldCart);
    const newCart = dishInCart
      ? oldCart.map((d) =>
          d.dish_id === dish.dish_id
            ? {...d, dish_amount: d.dish_amount + 1}
            : d,
        )
      : [
          ...oldCart,
          {
            dish_id: dish.dish_id,
            dish_name_en: dish.dish_name_en,
            dish_name_fi: dish.dish_name_fi,
            price: dish.price,
            dish_amount: 1,
          },
        ];

    setCurrentCart(newCart);
    setAmount(amount + 1);
  };

  const removeFromCart = () => {
    if (amount > 0) {
      const oldCart = getCurrentCart();
      const newCart = oldCart
        .map((d) =>
          d.dish_id === dish.dish_id ? {...d, dish_amount: d.amount - 1} : d,
        )
        .filter((d) => d.dish_amount > 0);

      setCurrentCart(newCart);
      setAmount(amount - 1);
    }
  };
  /*
  const handleDelete = async (event) => {
    event.stopPropagation();
    if (!window.confirm('Do you want to delete this dish?')) return;
    try {
      const token = localStorage.getItem('token');
      await deleteDish(dish.dish_id, token);
      navigate('/');
    } catch (error) {
      console.log(error);
    }
  };
*/
  return (
    <div className="p-4">
      <h1 className="mb-1 text-xl font-bold">{dish.dish_name_en}</h1>
      <img
        className="mb-1 w-full aspect-video rounded object-cover"
        src={RESTAURANT_FILE_UPLOAD + '/' + dish.filename}
        alt={'img placeholder'}
      />
      {/* <img
        src={RESTAURANT_FILE_UPLOAD + '/' + dish.filename}
        alt={'img placeholder'}
      /> */}
      <p>Description: {dish.description_en}</p>
      <p>Calories: {dish.calories}</p>
      <p>Carbs: {dish.carbs}</p>
      <p>Fat: {dish.fat}</p>
      <p>Saturated fat: {dish.saturated_fat}</p>
      <p>Protein: {dish.protein}</p>
      <p>Allergens: {dish.allergens_en}</p>
      <p>Price: {dish.price}</p>
      {amount ? <p>In cart: {amount}</p> : <p>&nbsp;</p>}
      {dish.weekday === today ? (
        <div className="flex gap-4">
          <button
            className="bg-red-500 p-0 w-15 h-15 border border-b-8 border-white rounded-full text-5xl font-bold leading-none flex items-center justify-center disabled:bg-gray-400 hover:bg-red-600 active:scale-95 transition"
            onClick={removeFromCart}
            disabled={amount < 1}
            aria-label="Remove item"
          >
            <FaMinus size={24} />
          </button>
          <button
            className="bg-green-500 p-0 w-15 h-15 border border-b-8 border-white rounded-full text-5xl font-bold leading-none flex items-center justify-center hover:bg-green-600 active:scale-95 transition"
            onClick={addToCart}
            aria-label="Add item"
          >
            <FaPlus size={24} />
          </button>
          {user?.role === 'admin' ? (
            <>
              <NavLink to="/modify" state={{dish}} aria-label="Modify dish">
                <FaPencilAlt size={24} />
              </NavLink>

              {/*<button onClick={handleDelete} aria-label="Delete dish">
                <FaTrash size={24} />
              </button>*/}
            </>
          ) : (
            <></>
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Dish;
