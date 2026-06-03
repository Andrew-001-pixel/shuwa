import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Routes = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate('/routes', { replace: true });
  }, [navigate]);
  
  return null;
};

export default Routes;