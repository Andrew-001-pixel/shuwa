import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const RoutesList = () => {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      setLoading(true);
      const res = await API.get('/routes');
      setRoutes(res.data);
    } catch (error) {
      showToast('Failed to load routes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this route?')) return;

    try {
      await API.delete(`/routes/${id}`);
      showToast('Route deleted successfully', 'success');
      loadRoutes();
    } catch (error) {
      showToast('Failed to delete route', 'error');
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Routes List</h1>
        <Link to="/routes/create" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Add New Route
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading routes...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Route ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Origin</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Destination</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Distance</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Duration</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No routes found</td>
                </tr>
              ) : (
                routes.map((r) => (
                  <tr key={r.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{r.routeId}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{r.origin}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{r.destination}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{r.distance}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{r.estimatedDuration}</td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <Link to={`/routes/edit/${r.id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(r.id)} className="text-red-600 hover:text-red-800 font-semibold">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default RoutesList;