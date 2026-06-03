# Database Setup

## Instructions

1. **Create MySQL Database**
   - Use the provided `schema.sql` file to create all tables
   - Run: `mysql -u root -p < schema.sql`
   - Or manually execute the SQL commands in your MySQL client

2. **Add Email Column (If Upgrading from Old Database)**
   - If you have an existing Users table without the email column
   - Run: `mysql -u root -p < add_email_column.sql`
   - This will add the email column and populate it with existing users

3. **Environment Variables**
   - Create a `.env` file in the backend-project root
   - Configure the following variables:

   ```
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=btbs_db
   DB_USER=root
   DB_PASSWORD=your_password
   
   # Server Configuration
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   
   # Other Configuration
   NODE_ENV=development
   ```

3. **Install Dependencies**
   - Run: `npm install`
   - This will install Sequelize and MySQL2 packages

4. **Start the Server**
   - Development: `npm run dev`
   - Production: `npm start`

## Database Schema

The database consists of 4 main tables:

### Users
- `id` (Primary Key)
- `username` (String, Unique)
- `email` (String, Unique) - **NEW**
- `password` (String)
- Timestamps (createdAt, updatedAt)

### Passengers
- `id` (Primary Key)
- `passengerId` (String, Unique)
- `firstName` (String)
- `lastName` (String)
- `idNumber` (String)
- `telephone` (String)
- `gender` (String)
- Timestamps (createdAt, updatedAt)

### Routes
- `id` (Primary Key)
- `routeId` (String, Unique)
- `origin` (String)
- `destination` (String)
- `distance` (String)
- `estimatedDuration` (String)
- Timestamps (createdAt, updatedAt)

### Tickets
- `id` (Primary Key)
- `ticketId` (String, Unique)
- `seatNumber` (String)
- `travelDate` (Date)
- `ticketPrice` (Decimal)
- `paymentStatus` (String)
- `passengerId` (Foreign Key → Passengers)
- `routeId` (Foreign Key → Routes)

## New Features

### Password Recovery
- Users can now reset their password using the "Forgot Password" feature on the login page
- Requires email address and new password (confirmed)
- Endpoint: `POST /api/users/forgot-password`
- Request body: `{ email, newPassword }`

### User Email
- Email is now required during registration
- Email must be unique (no two users can have the same email)
- Email validation is enforced on the backend
- Timestamps (createdAt, updatedAt)
