const RESTAURANT_FILE_UPLOAD = import.meta.env.VITE_RESTAURANT_FILE_UPLOAD;
import {useState, useEffect} from 'react';

const RESTAURANT_FILE_UPLOAD = import.meta.env.VITE_RESTAURANT_FILE_UPLOAD;
import {useState, useEffect} from 'react';

const Dish = ({dish}) => {
  const [amount, setAmount] = useState(0);
  // const [cart, setCart] = useState([]);
  // console.log(dish);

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
      // if (!currentCart) {
      //   currentCart = [];
      // }
      const dishInCart = findDish(currentCart);
      if (dishInCart) {
        setAmount(dishInCart.amount);
      }
    };
    readStorage();
  }, []);

  const addToCart = () => {
    const oldCart = getCurrentCart();
    const dishInCart = findDish(oldCart);
    const newCart = dishInCart
      ? oldCart.map((d) =>
          d.dish_id === dish.dish_id ? {...d, amount: d.amount + 1} : d,
        )
      : [...oldCart, {dish_id: dish.dish_id, amount: 1}];

    setCurrentCart(newCart);
    setAmount(amount + 1);
  };

  const removeFromCart = () => {
    console.log('remove');
    if (amount > 0) {
      const oldCart = getCurrentCart();
      const newCart = oldCart.map((d) =>
        d.dish_id === dish.dish_id ? {...d, amount: d.amount - 1} : d,
      );
      newCart.filter((d) => d.amount > 0);

      localStorage.setItem('cart', JSON.stringify(newCart));
      setAmount(amount - 1);
    }
  };

  return (
    <div className="p-4">
      <h1>{dish.dish_name_en}</h1>
      <img
        src={RESTAURANT_FILE_UPLOAD + '/' + dish.filename}
        alt={'img placeholder'}
      />
      <img
        src={RESTAURANT_FILE_UPLOAD + '/' + dish.filename}
        alt={'img placeholder'}
      />
      <p>Description: {dish.description_en}</p>
      <p>Calories: {dish.calories}</p>
      <p>Carbs: {dish.carbs}</p>
      <p>Fat: {dish.fat}</p>
      <p>Saturated fat: {dish.saturated_fat}</p>
      <p>Protein: {dish.protein}</p>
      <p>Price: {dish.price}</p>
      <p>In cart: {amount}</p>
      <div className="flex gap-4">
        <button
          className="bg-red-500"
          onClick={removeFromCart}
          disabled={amount < 1}
        >
          -
        </button>
        <button className="bg-green-500" onClick={addToCart}>
          +
        </button>
      </div>
    </div>
  );
};

export default Dish;
