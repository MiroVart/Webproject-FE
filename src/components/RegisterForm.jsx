import {useUser} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

const RegisterForm = ({setDisplayLogin}) => {
  const {postRegistration} = useUser();

  const initValues = {
    name: '',
    username: '',
    password: '',
    email: '',
  };

  const doRegister = async (formData) => {
    try {
      const result = await postRegistration(formData);
      alert('Registration successful, ' + result.message);
      setDisplayLogin(true);
    } catch (error) {
      alert('Registration failed: ' + error.message);
    }
  };

  const {handleInputChange, handleSubmit} = useForm(doRegister, initValues);

  return (
    <div className="bg-gray-900 text-white">
      <div className="text-3xl text-black bg-amber-500 p-2">
        <h1 className="mx-auto max-w-6xl text-3xl font-bold md:text-4xl text-center">
          Register an account
        </h1>
      </div>
      <form onSubmit={handleSubmit} className="p-2">
        <div>
          <label htmlFor="regname">Name *</label>
          <input
            name="name"
            type="text"
            id="regname"
            minLength={3}
            maxLength={50}
            onChange={handleInputChange}
            autoComplete="name"
            required
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="reguser">Username *</label>
          <input
            name="username"
            type="text"
            id="reguser"
            minLength={3}
            maxLength={30}
            onChange={handleInputChange}
            autoComplete="username"
            required
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="regpassword">Password *</label>
          <input
            name="password"
            type="password"
            id="regpassword"
            minLength={8}
            maxLength={20}
            onChange={handleInputChange}
            autoComplete="password"
            required
            className="bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="email">Email *</label>
          <input
            name="email"
            type="email"
            id="email"
            onChange={handleInputChange}
            autoComplete="email"
            required
            className="bg-white text-black"
          />
        </div>
        <button
          type="submit"
          className="hover:bg-green-600 border border-b-8 border-white active:scale-95 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
