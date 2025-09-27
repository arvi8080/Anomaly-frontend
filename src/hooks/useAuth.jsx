import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');

      if (token) {
        // Optional: Add token validation here (expiry check, JWT decode)
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        navigate('/login', { replace: true }); // replace prevents back navigation
      }
      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  return { isAuthenticated, loading };
};

export default useAuth;
