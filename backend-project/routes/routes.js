const express = require('express');
const router = express.Router();
const pool = require('../database/database');

// Get all routes from database
router.get('/', async (req, res) => {
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to get all routes, newest first
    const sql = 'SELECT * FROM Routes ORDER BY id DESC';
    
    // Execute the query
    const [routes] = await connection.execute(sql);
    
    // Release connection
    connection.release();
    
    // Send the routes as JSON response
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single route by ID
router.get('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to find route by ID
    const sql = 'SELECT * FROM Routes WHERE id = ?';
    
    // Execute query
    const [rows] = await connection.execute(sql, [id]);
    
    // Release connection
    connection.release();
    
    // Check if route found
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Route not found' });
    }
    
    // Send the route data
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new route
router.post('/', async (req, res) => {
  // Get route data from request body
  const { routeId, origin, destination, distance, estimatedDuration } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to insert new route
    const sql = 'INSERT INTO Routes (routeId, origin, destination, distance, estimatedDuration) VALUES (?, ?, ?, ?, ?)';
    
    // Execute insert query
    const [result] = await connection.execute(sql, [routeId, origin, destination, distance, estimatedDuration]);
    
    // Release connection
    connection.release();
    
    // Send success response with new route ID
    res.status(201).json({ id: result.insertId, routeId, origin, destination, distance, estimatedDuration });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update route by ID
router.put('/:id', async (req, res) => {
  // Get ID from URL and data from request body
  const { id } = req.params;
  const { routeId, origin, destination, distance, estimatedDuration } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if route exists first
    const checkSql = 'SELECT * FROM Routes WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Route not found' });
    }
    
    // SQL query to update route
    const updateSql = 'UPDATE Routes SET routeId = ?, origin = ?, destination = ?, distance = ?, estimatedDuration = ? WHERE id = ?';
    
    // Execute update query
    await connection.execute(updateSql, [routeId, origin, destination, distance, estimatedDuration, id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ id, routeId, origin, destination, distance, estimatedDuration });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete route by ID
router.delete('/:id', async (req, res) => {
  // Get ID from URL parameters
  const { id } = req.params;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if route exists first
    const checkSql = 'SELECT * FROM Routes WHERE id = ?';
    const [existing] = await connection.execute(checkSql, [id]);
    
    if (existing.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Route not found' });
    }
    
    // SQL query to delete route
    const deleteSql = 'DELETE FROM Routes WHERE id = ?';
    
    // Execute delete query
    await connection.execute(deleteSql, [id]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ message: 'Route deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;