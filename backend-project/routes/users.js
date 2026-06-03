const express = require('express');
const router = express.Router();
const pool = require('../database/database');

// Get all users
router.get('/', async (req, res) => {
  try {
    // Get a connection from the pool
    const connection = await pool.getConnection();
    
    // SQL query to get all users
    const sql = 'SELECT id, username, email FROM Users ORDER BY id DESC';
    
    // Execute the query
    const [users] = await connection.execute(sql);
    
    // Release the connection back to the pool
    connection.release();
    
    // Send the users as JSON response
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login route - check username and password
router.post('/login', async (req, res) => {
  // Get username and password from request body
  const { username, password } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // SQL query to find user with matching username and password
    const sql = 'SELECT id, username, email FROM Users WHERE username = ? AND password = ?';
    
    // Execute query with parameters (safe from SQL injection)
    const [rows] = await connection.execute(sql, [username, password]);
    
    // Release connection
    connection.release();
    
    // Check if user found
    if (rows.length > 0) {
      // User found - send success response
      res.json({ success: true, user: { username: rows[0].username, email: rows[0].email } });
    } else {
      // User not found - send error
      res.status(401).json({ success: false, message: 'Invalid username or password' });
    }
  } catch (error) {
    connection.release();
    res.status(500).json({ success: false, message: error.message });
  }
});

// Register route - create new user
router.post('/register', async (req, res) => {
  // Get user data from request body
  const { username, email, password } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if username already exists
    const checkUsernameSql = 'SELECT id FROM Users WHERE username = ?';
    const [usernameExists] = await connection.execute(checkUsernameSql, [username]);
    
    if (usernameExists.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Username already exists' });
    }
    
    // Check if email already exists
    const checkEmailSql = 'SELECT id FROM Users WHERE email = ?';
    const [emailExists] = await connection.execute(checkEmailSql, [email]);
    
    if (emailExists.length > 0) {
      connection.release();
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }
    
    // Insert new user into database
    const insertSql = 'INSERT INTO Users (username, email, password) VALUES (?, ?, ?)';
    const [result] = await connection.execute(insertSql, [username, email, password]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.status(201).json({ success: true, user: { username, email } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Forgot password route - reset password by email
router.post('/forgot-password', async (req, res) => {
  // Get email and new password from request body
  const { email, newPassword } = req.body;
  
  try {
    // Get database connection
    const connection = await pool.getConnection();
    
    // Check if email exists in database
    const checkSql = 'SELECT id FROM Users WHERE email = ?';
    const [users] = await connection.execute(checkSql, [email]);
    
    // If email not found, send error
    if (users.length === 0) {
      connection.release();
      return res.status(404).json({ success: false, message: 'Email not found' });
    }
    
    // Update password for the user
    const updateSql = 'UPDATE Users SET password = ? WHERE email = ?';
    await connection.execute(updateSql, [newPassword, email]);
    
    // Release connection
    connection.release();
    
    // Send success response
    res.json({ success: true, message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;