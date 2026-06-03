import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../api/axiosConfig';
import { useToast, ToastContainer } from '../components/Toast';

const TicketsForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toasts, showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [passengers, setPassengers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [formData, setFormData] = useState({
    ticketId: '',
    seatNumber: '',
    travelDate: '',
    ticketPrice: '',
    paymentStatus: 'Paid',
    passengerId: '',
    routeId: ''
  });

  useEffect(() => {
    loadPassengersAndRoutes();
    if (id) {
      loadTicket();
    }
  }, [id]);

  const loadPassengersAndRoutes = async () => {
    try {
      const passRes = await API.get('/passengers');
      const routeRes = await API.get('/routes');
      setPassengers(passRes.data);
      setRoutes(routeRes.data);
    } catch (error) {
      showToast('Failed to load data', 'error');
    }
  };

  const loadTicket = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/tickets/${id}`);
      const ticket = res.data;
      setFormData({
        ticketId: ticket.ticketId,
        seatNumber: ticket.seatNumber,
        travelDate: ticket.travelDate ? ticket.travelDate.split('T')[0] : '',
        ticketPrice: ticket.ticketPrice,
        paymentStatus: ticket.paymentStatus,
        passengerId: ticket.Passenger ? String(ticket.Passenger.id) : String(ticket.passengerId),
        routeId: ticket.Route ? String(ticket.Route.id) : String(ticket.routeId)
      });
    } catch (error) {
      showToast('Failed to load ticket', 'error');
      navigate('/tickets');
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

    const dataToSend = {
      ...formData,
      passengerId: parseInt(formData.passengerId),
      routeId: parseInt(formData.routeId),
      ticketPrice: parseFloat(formData.ticketPrice)
    };

    try {
      if (id) {
        await API.put(`/tickets/${id}`, dataToSend);
        showToast('Ticket updated successfully', 'success');
      } else {
        await API.post('/tickets', dataToSend);
        showToast('Ticket created successfully', 'success');
      }
      setTimeout(() => navigate('/tickets'), 1500);
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to save ticket', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/tickets" className="text-blue-600 hover:text-blue-800 font-semibold">
          {id ? 'Back to Tickets' : 'All Tickets'}
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          {id ? 'Edit Ticket' : 'Add New Ticket'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Ticket ID</label>
            <input
              type="text"
              name="ticketId"
              value={formData.ticketId}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Passenger</label>
            <select
              name="passengerId"
              value={formData.passengerId}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Passenger --</option>
              {passengers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName} (ID: {p.passengerId})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Route</label>
            <select
              name="routeId"
              value={formData.routeId}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">-- Select Route --</option>
              {routes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.origin} - {r.destination}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Seat Number</label>
            <input
              type="text"
              name="seatNumber"
              value={formData.seatNumber}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Travel Date</label>
            <input
              type="date"
              name="travelDate"
              value={formData.travelDate}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Ticket Price</label>
            <input
              type="number"
              name="ticketPrice"
              value={formData.ticketPrice}
              onChange={handleInputChange}
              required
              step="0.01"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Payment Status</label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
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
            <Link to="/tickets" className="flex-1 bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition text-center font-semibold">
              Cancel
            </Link>
          </div>
        </form>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default TicketsForm;