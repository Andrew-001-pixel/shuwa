const express = require('express');
const router = express.Router();
const pool = require('../database/database');

// Get all tickets with passenger and route information
router.get('/', async (req, res) => {
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to get all tickets with JOIN to get passenger and route names
    // LEFT JOIN gets related data from Passengers and Routes tables
    const sql = `
      SELECT 
        t.id, t.ticketId, t.seatNumber, t.travelDate, t.ticketPrice, t.paymentStatus,
        t.passengerId, t.routeId,
        p.firstName, p.lastName,
        r.origin, r.destination
      FROM Tickets t
      LEFT JOIN Passengers p ON t.passengerId = p.id
      LEFT JOIN Routes r ON t.routeId = r.id
      ORDER BY t.id DESC
    `;
    
    // Execute the query
    const [tickets] = await connection.execute(sql);
    
    // Release connection
    connection.release();
    
    // Format the data to match frontend expectations
    // This groups passenger and route info into nested objects
    const formattedTickets = tickets.map(ticket => ({
      id: ticket.id,
      ticketId: ticket.ticketId,
      seatNumber: ticket.seatNumber,
      travelDate: ticket.travelDate,
      ticketPrice: ticket.ticketPrice,
      paymentStatus: ticket.paymentStatus,
      passengerId: ticket.passengerId,
      routeId: ticket.routeId,
      Passenger: {
        id: ticket.passengerId,
        firstName: ticket.firstName,
        lastName: ticket.lastName
      },
      Route: {
        id: ticket.routeId,
        origin: ticket.origin,
        destination: ticket.destination
      }
    }));
    
    // Send the formatted tickets as JSON response
    res.json(formattedTickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new ticket
router.post('/', async (req, res) => {
  // Get ticket data from request body
  const { ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to insert new ticket
    const sql = 'INSERT INTO Tickets (ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId) VALUES (?, ?, ?, ?, ?, ?, ?)';
    
    // Execute insert query
    const [result] = await connection.execute(sql, [ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId]);
    
    // Release connection
    connection.release();
    
    // Send success response with new ticket ID
    res.status(201).json({ 
      id: result.insertId, 
      ticketId, 
      seatNumber, 
      travelDate, 
      ticketPrice, 
      paymentStatus, 
      passengerId, 
      routeId 
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get single ticket by ID for editing
router.get('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to find ticket by ID with passenger and route info
    const sql = `
      SELECT 
        t.id, t.ticketId, t.seatNumber, t.travelDate, t.ticketPrice, t.paymentStatus,
        t.passengerId, t.routeId,
        p.firstName, p.lastName,
        r.origin, r.destination
      FROM Tickets t
      LEFT JOIN Passengers p ON t.passengerId = p.id
      LEFT JOIN Routes r ON t.routeId = r.id
      WHERE t.id = ?
    `;
    
    // Execute query
    const [rows] = await connection.execute(sql, [id]);
    
    // Release connection
    connection.release();
    
    // Check if ticket found
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Ticket not found' });
    }
    
    // Format the ticket data to match frontend expectations
    const ticket = rows[0];
    const formattedTicket = {
      id: ticket.id,
      ticketId: ticket.ticketId,
      seatNumber: ticket.seatNumber,
      travelDate: ticket.travelDate,
      ticketPrice: ticket.ticketPrice,
      paymentStatus: ticket.paymentStatus,
      passengerId: ticket.passengerId,
      routeId: ticket.routeId,
      Passenger: {
        id: ticket.passengerId,
        firstName: ticket.firstName,
        lastName: ticket.lastName
      },
      Route: {
        id: ticket.routeId,
        origin: ticket.origin,
        destination: ticket.destination
      }
    };
    
    // Send the ticket data
    res.json(formattedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update ticket by ID
router.put('/:id', async (req, res) => {
  // Get ID from URL and data from request body
  const { id } = req.params;
  const { ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if ticket exists first
    const checkSql = 'SELECT * FROM Tickets WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Ticket not found' });
    }
    
    // SQL query to update ticket
    const updateSql = 'UPDATE Tickets SET ticketId = ?, seatNumber = ?, travelDate = ?, ticketPrice = ?, paymentStatus = ?, passengerId = ?, routeId = ? WHERE id = ?';
    
    // Execute update query
    await connection.execute(updateSql, [ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId, id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ id, ticketId, seatNumber, travelDate, ticketPrice, paymentStatus, passengerId, routeId });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete ticket by ID
router.delete('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if ticket exists first
    const checkSql = 'SELECT * FROM Tickets WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Ticket not found' });
    }
    
    // SQL query to delete ticket
    const deleteSql = 'DELETE FROM Tickets WHERE id = ?';
    
    // Execute delete query
    await connection.execute(deleteSql, [id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ message: 'Ticket deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;