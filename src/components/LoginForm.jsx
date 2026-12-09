import useForm from '../hooks/formHooks';
import {useUserContext} from '../hooks/contextHooks';

const LoginForm = () => {
  const initValues = {
    username: '',
    password: '',
  };
  const {handleLogin} = useUserContext();

  const doLogin = async (formData) => {
    try {
      handleLogin(formData);
    } catch (error) {
      console.log(error);
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );

  return (
    <div className="bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
          Login
        </h1>
      </div>
      <form onSubmit={handleSubmit} className="p-2">
        <div>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            minLength={3}
            maxLength={30}
            onChange={handleInputChange}
            autoComplete="username"
            required
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            minLength={8}
            maxLength={20}
            onChange={handleInputChange}
            autoComplete="current-password"
            required
            className="bg-white text-black"
          />
        </div>
        <button
          type="submit"
          className="hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
