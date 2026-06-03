import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const PassengersForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toasts, showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    passengerId: '',
    firstName: '',
    lastName: '',
    idNumber: '',
    telephone: '',
    gender: 'Male'
  });

  useEffect(() => {
    if (id) {
      loadPassenger();
    }
  }, [id]);

  const loadPassenger = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/passengers/${id}`);
      setFormData(res.data);
    } catch (error) {
      showToast('Failed to load passenger', 'error');
      navigate('/passengers');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        await API.put(`/passengers/${id}`, formData);
        showToast('Passenger updated successfully', 'success');
      } else {
        await API.post('/passengers', formData);
        showToast('Passenger created successfully', 'success');
      }
      setTimeout(() => navigate('/passengers'), 1500);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save passenger', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/passengers" className="text-blue-600 hover:text-blue-800 font-semibold">{id ? 'Back to Passengers' : 'All Passengers'}</Link>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">{id ? 'Edit Passenger' : 'Add New Passenger'}</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Passenger ID</label>
            <input
              type="text"
              name="passengerId"
              value={formData.passengerId}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">ID Number</label>
            <input
              type="text"
              name="idNumber"
              value={formData.idNumber}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Telephone</label>
            <input
              type="text"
              name="telephone"
              value={formData.telephone}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 font-semibold"
            >
              {loading ? 'Saving...' : id ? 'Update' : 'Create'}
            </button>
            <Link to="/passengers" className="flex-1 bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition text-center font-semibold">
              Cancel
            </Link>
          </div>
        </form>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default PassengersForm;
