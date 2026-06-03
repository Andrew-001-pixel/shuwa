import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const TicketsList = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const res = await API.get('/tickets');
      setTickets(res.data);
    } catch (error) {
      showToast('Failed to load tickets', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) return;

    try {
      await API.delete(`/tickets/${id}`);
      showToast('Ticket deleted successfully', 'success');
      loadTickets();
    } catch (error) {
      showToast('Failed to delete ticket', 'error');
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Tickets List</h1>
        <Link to="/tickets/create" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Add New Ticket
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading tickets...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ticket ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Passenger</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Route</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Seat</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-4 text-center text-gray-500">No tickets found</td>
                </tr>
              ) : (
                tickets.map((t) => (
                  <tr key={t.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{t.ticketId}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {t.Passenger ? `${t.Passenger.firstName} ${t.Passenger.lastName}` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {t.Route ? `${t.Route.origin} - ${t.Route.destination}` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">{t.seatNumber}</td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {new Date(t.travelDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">{t.ticketPrice} RWF</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        t.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {t.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <Link to={`/tickets/edit/${t.id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(t.id)} className="text-red-600 hover:text-red-800 font-semibold">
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

export default TicketsList;