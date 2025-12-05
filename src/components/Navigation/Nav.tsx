import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Nav() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check authentication status on mount
    const authStatus = localStorage.getItem('isAuthenticated');
    setIsAuthenticated(authStatus === 'true');

    // Listen for changes to localStorage
    const handleStorageChange = () => {
      const updatedAuthStatus = localStorage.getItem('isAuthenticated');
      setIsAuthenticated(updatedAuthStatus === 'true');
    };

    window.addEventListener('storage', handleStorageChange);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Handle user logout
  const handleLogout = () => {
    //localStorage.removeItem('isAuthenticated');
    //window.dispatchEvent(new Event('storage')); // Trigger storage event manually
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex space-x-4">
        <Link to="/hr" className="hover:text-gray-300">HR Policy</Link>
        <Link to="/employee" className="hover:text-gray-300">Employee Policy</Link>
      </div>
      <div className="flex space-x-4">
        {/* Show Login or Logout based on authentication status */}
        {!isAuthenticated ? (
          <Link to="/" className="hover:text-gray-300">Login</Link>
        ) : (
          <button onClick={handleLogout} className="hover:text-gray-300">Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Nav;
