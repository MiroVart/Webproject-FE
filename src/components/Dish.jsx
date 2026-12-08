const RESTAURANT_FILE_UPLOAD = import.meta.env.VITE_RESTAURANT_FILE_UPLOAD;
import {useState, useEffect} from 'react';

const Dish = ({dish}) => {
  const [amount, setAmount] = useState(0);
  const [cart, setCart] = useState([]);
  // console.log(dish);

  useEffect(() => {
    const readStorage = () => {
      const currentCart = JSON.parse(localStorage.getItem('cart'));
      currentCart ? setCart(currentCart) : setCart([]);
    };
    readStorage();
  }, []);

  // const getCurrentCart = () => {
  //   return localStorage.getItem('cart');
  // };
  const addToCart = () => {
    // const currentCart = JSON.parse(getCurrentCart()); //.filter(d => d.dish_id === dish.dish_id);
    // localStorage.setItem('cart');
    setAmount(amount + 1);
    console.log('Added to cart.', dish.dish_id, 'Amount: ', amount);
    const dishInCart = cart.find((d) => d.dish_id === dish.dish_id);
    dishInCart
      ? (dishInCart.amount = amount)
      : cart.push({dish_id: dish.dish_id, amount: 1});
    console.log(cart);
  };

  const removeFromCart = () => {
    console.log('remove');
    if (amount > 0) {
      console.log('Removed from cart.', dish.dish_id);
      setAmount(amount - 1);
    }
  };

  return (
    <div className="p-4">
      <h1 className="mb-1 text-xl font-bold">{dish.dish_name_en}</h1>
      <img
        className="mb-1 w-full aspect-video rounded object-cover"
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
      {amount ? <p>In cart: {amount}</p> : <></>}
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
