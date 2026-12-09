import useForm from '../hooks/formHooks';
import {useNavigate, useLocation} from 'react-router';
import {useDishes} from '../hooks/apiHooks';
import {useState} from 'react';

const ModifyDish = () => {
  const [file, setFile] = useState(null);
  const {state} = useLocation();
  const item = state?.dish;

  const {modifyDish} = useDishes();
  const navigate = useNavigate();

  const initValues = {
    dish_name_en: item.dish_name_en,
    dish_name_fi: item.dish_name_fi,
    type: item.type,
    weekday: item.weekday,
    price: item.price,
    calories: item.calories,
    carbs: item.carbs,
    fat: item.fat,
    saturated_fat: item.saturated_fat,
    protein: item.protein,
    fiber: item.fiber,
    allergens_en: item.allergens_en,
    allergens_fi: item.allergens_fi,
    description_en: item.description_en,
    description_fi: item.description_fi,
    available: item.available,
  };

  const doModify = async (formData) => {
    const token = localStorage.getItem('token');
    await modifyDish(item.dish_id, formData, token);
    navigate('/');
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doModify,
    initValues,
  );
  /*
  if (!item) {
    return (
      <div className="p-4">
        <p>No dish selected. Please select a dish to edit from the menu.</p>
        <NavLink to="/" className="underline text-amber-500">
          Back to menu
        </NavLink>
      </div>
    );
  }
*/
  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  return (
    <div className="bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1>Modify dish</h1>
      </div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="dish_name_en">Dish name (en) *</label>
          <input
            name="dish_name_en"
            type="text"
            id="dish_name_en"
            value={inputs.dish_name_en}
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="dish_name_fi">Dish name (fi) *</label>
          <input
            name="dish_name_fi"
            type="text"
            id="dish_name_fi"
            value={inputs.dish_name_fi}
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="description_en">Description (en)</label>
          <textarea
            name="description_en"
            rows={5}
            id="description_en"
            value={inputs.description_en}
            onChange={handleInputChange}
            className="bg-white text-black"
          ></textarea>
        </div>
        <div>
          <label htmlFor="description_fi">Description (fi)</label>
          <textarea
            name="description_fi"
            rows={5}
            id="description_fi"
            value={inputs.description_fi}
            onChange={handleInputChange}
            className="bg-white text-black"
          ></textarea>
        </div>
        <div>
          <label htmlFor="allergens_en">Allergens (en)</label>
          <input
            name="allergens_en"
            type="text"
            id="allergens_en"
            value={inputs.allergens_en}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="allergens_fi">Allergens (fi)</label>
          <input
            name="allergens_fi"
            type="text"
            id="allergens_fi"
            value={inputs.allergens_fi}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="type">Type of course *</label>
          <input
            name="type"
            type="text"
            id="type"
            value={inputs.type}
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="weekday">Day *</label>
          <input
            name="weekday"
            type="text"
            id="weekday"
            value={inputs.weekday}
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="price">Price (€) *</label>
          <input
            name="price"
            type="number"
            id="price"
            min="0"
            step="0.01"
            value={inputs.price}
            required
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="calories">Calories</label>
          <input
            name="calories"
            type="number"
            id="calories"
            min="0"
            value={inputs.calories}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="carbs">Carbs</label>
          <input
            name="carbs"
            type="number"
            id="carbs"
            min="0"
            value={inputs.carbs}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="fat">Fat</label>
          <input
            name="fat"
            type="number"
            id="fat"
            min="0"
            value={inputs.fat}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="saturated_fat">Saturated fat</label>
          <input
            name="saturated_fat"
            type="number"
            id="saturated_fat"
            min="0"
            value={inputs.saturated_fat}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="protein">Protein</label>
          <input
            name="protein"
            type="number"
            id="protein"
            min="0"
            value={inputs.protein}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="fiber">Fiber</label>
          <input
            name="fiber"
            type="number"
            id="fiber"
            min="0"
            value={inputs.fiber}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="available">Available</label>
          <input
            name="available"
            type="number"
            id="available"
            min="0"
            max="1"
            value={inputs.available}
            onChange={handleInputChange}
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="bg-white text-black"
          />
        </div>
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : `${import.meta.env.VITE_RESTAURANT_FILE_UPLOAD}/${item.filename}`
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          className="hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default ModifyDish;
