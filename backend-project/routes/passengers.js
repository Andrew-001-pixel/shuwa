const express = require('express');
const router = express.Router();
const pool = require('../database/database');

// Get all passengers from database
router.get('/', async (req, res) => {
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to get all passengers, newest first
    const sql = 'SELECT * FROM Passengers ORDER BY id DESC';
    
    // Execute the query
    const [passengers] = await connection.execute(sql);
    
    // Release connection
    connection.release();
    
    // Send the passengers as JSON response
    res.json(passengers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single passenger by ID
router.get('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to find passenger by ID
    const sql = 'SELECT * FROM Passengers WHERE id = ?';
    
    // Execute query
    const [rows] = await connection.execute(sql, [id]);
    
    // Release connection
    connection.release();
    
    // Check if passenger found
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    // Send the passenger data
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new passenger
router.post('/', async (req, res) => {
  // Get passenger data from request body
  const { passengerId, firstName, lastName, idNumber, telephone, gender } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to insert new passenger
    const sql = 'INSERT INTO Passengers (passengerId, firstName, lastName, idNumber, telephone, gender) VALUES (?, ?, ?, ?, ?, ?)';
    
    // Execute insert query
    const [result] = await connection.execute(sql, [passengerId, firstName, lastName, idNumber, telephone, gender]);
    
    // Release connection
    connection.release();
    
    // Send success response with new passenger ID
    res.status(201).json({ id: result.insertId, passengerId, firstName, lastName, idNumber, telephone, gender });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update passenger by ID
router.put('/:id', async (req, res) => {
  // Get ID from URL and data from request body
  const { id } = req.params;
  const { passengerId, firstName, lastName, idNumber, telephone, gender } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if passenger exists first
    const checkSql = 'SELECT * FROM Passengers WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    // SQL query to update passenger
    const updateSql = 'UPDATE Passengers SET passengerId = ?, firstName = ?, lastName = ?, idNumber = ?, telephone = ?, gender = ? WHERE id = ?';
    
    // Execute update query
    await connection.execute(updateSql, [passengerId, firstName, lastName, idNumber, telephone, gender, id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ id, passengerId, firstName, lastName, idNumber, telephone, gender });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete passenger by ID
router.delete('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if passenger exists first
    const checkSql = 'SELECT * FROM Passengers WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Passenger not found' });
    }
    
    // SQL query to delete passenger
    const deleteSql = 'DELETE FROM Passengers WHERE id = ?';
    
    // Execute delete query
    await connection.execute(deleteSql, [id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ message: 'Passenger deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;