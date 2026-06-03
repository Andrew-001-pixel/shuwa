const { DataTypes } = require('sequelize');
const sequelize = require('../database/database');

const Ticket = sequelize.define('Ticket', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ticketId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  seatNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },
  travelDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  ticketPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  paymentStatus: {
    type: DataTypes.STRING,
    allowNull: false
  },
  passengerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Passengers',
      key: 'id'
    }
  },
  routeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Routes',
      key: 'id'
    }
  }
}, {
  timestamps: true,
  tableName: 'Tickets'
});

module.exports = Ticket;
