import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const PassengersList = () => {
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  useEffect(() => {
    loadPassengers();
  }, []);

  const loadPassengers = async () => {
    try {
      setLoading(true);
      const res = await API.get('/passengers');
      setPassengers(res.data);
    } catch (error) {
      showToast('Failed to load passengers', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this passenger?')) return;

    try {
      await API.delete(`/passengers/${id}`);
      showToast('Passenger deleted successfully', 'success');
      loadPassengers();
    } catch (error) {
      showToast('Failed to delete passenger', 'error');
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Passengers List</h1>
        <Link to="/passengers/create" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Add New Passenger
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading passengers...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">ID Number</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Gender</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {passengers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No passengers found</td>
                </tr>
              ) : (
                passengers.map((p) => (
                  <tr key={p.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{p.passengerId}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{p.firstName} {p.lastName}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{p.idNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{p.telephone}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">{p.gender}</td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <Link to={`/passengers/edit/${p.id}`} className="text-blue-600 hover:text-blue-800 font-semibold">Edit</Link>
                      <button onClick={() => handleDelete(p.id)} className="text-red-600 hover:text-red-800 font-semibold">Delete</button>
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

export default PassengersList;
