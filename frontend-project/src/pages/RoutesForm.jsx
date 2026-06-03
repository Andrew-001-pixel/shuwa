import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const RoutesForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toasts, showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    routeId: '',
    origin: '',
    destination: '',
    distance: '',
    estimatedDuration: ''
  });

  useEffect(() => {
    if (id) {
      loadRoute();
    }
  }, [id]);

  const loadRoute = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/routes/${id}`);
      setFormData(res.data);
    } catch (error) {
      showToast('Failed to load route', 'error');
      navigate('/routes');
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
        await API.put(`/routes/${id}`, formData);
        showToast('Route updated successfully', 'success');
      } else {
        await API.post('/routes', formData);
        showToast('Route created successfully', 'success');
      }
      setTimeout(() => navigate('/routes'), 1500);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save route', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/routes" className="text-blue-600 hover:text-blue-800 font-semibold">
          {id ? 'Back to Routes' : 'All Routes'}
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          {id ? 'Edit Route' : 'Add New Route'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Route ID</label>
            <input
              type="text"
              name="routeId"
              value={formData.routeId}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. RT001"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Origin</label>
            <input
              type="text"
              name="origin"
              value={formData.origin}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Destination</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Distance</label>
            <input
              type="text"
              name="distance"
              value={formData.distance}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 135 km"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Duration</label>
            <input
              type="text"
              name="estimatedDuration"
              value={formData.estimatedDuration}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 2h 30m"
            />
          </div>

          <div className="flex gap-3 pt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 font-semibold"
            >
              {loading ? 'Saving...' : id ? 'Update' : 'Create'}
            </button>
            <Link to="/routes" className="flex-1 bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition text-center font-semibold">
              Cancel
            </Link>
          </div>
        </form>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default RoutesForm;