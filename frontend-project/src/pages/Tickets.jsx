import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Tickets = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate('/tickets', { replace: true });
  }, [navigate]);
  
  return null;
};

export default Tickets;