import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    role: 'employee' as 'employee' | 'hr',
    username: '',
    password: '',
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  //TODO: Replace with real authentication
  //TODO: When adding employee, add creds  
  const exampleCredentials = {
    employee: { username: 'employee1', password: '123' },
    hr: { username: 'hr1', password: '123' },
  };

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    setIsAuthenticated(authStatus === 'true');
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    const { username, password, role } = formData;
    const validCredentials =
      username === exampleCredentials[role].username &&
      password === exampleCredentials[role].password;

    if (validCredentials) {
      localStorage.setItem('isAuthenticated', 'true');
      if(role === 'hr') {
        localStorage.setItem('userRole', 'hr');
        console.log("HR logged in");
      }
      else {
        localStorage.setItem('userRole', 'employee');
        console.log("Employee logged in");
      }
      window.dispatchEvent(new Event('storage'));
      setIsAuthenticated(true);
      navigate(`/${role}`);
    } else {
      alert('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.dispatchEvent(new Event('storage'));
    setIsAuthenticated(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Login Page</h2>
        {!isAuthenticated && (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Username</label>
              <input
                type="text"
                name="username"
                className="w-full p-2 border border-gray-300 rounded"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                className="w-full p-2 border border-gray-300 rounded"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Role</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="role"
                    value="employee"
                    checked={formData.role === 'employee'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Employee
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="role"
                    value="hr"
                    checked={formData.role === 'hr'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  HR
                </label>
              </div>
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              Login
            </button>
          </>
        )}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Login;
