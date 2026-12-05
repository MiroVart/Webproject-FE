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

  // console.log(inputs);
  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="text-2xl text-black bg-amber-500 p-2"
      >
        <h1>Login</h1>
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
            className="border-black"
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
            className="border-black"
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginForm;
