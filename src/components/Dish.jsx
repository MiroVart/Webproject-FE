const RESTAURANT_FILE_UPLOAD = import.meta.env.VITE_RESTAURANT_FILE_UPLOAD;
const Dish = ({dish}) => {
  console.log(dish);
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
    </div>
  );
};

export default Dish;
