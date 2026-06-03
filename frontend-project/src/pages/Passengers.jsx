import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Passengers = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate('/passengers', { replace: true });
  }, [navigate]);
  
  return null;
};

export default Passengers;