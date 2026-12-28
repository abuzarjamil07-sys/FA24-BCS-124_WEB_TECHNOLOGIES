
# Russet - E-commerce Website

## Project Overview

Russet is an online jewellery shopping website.

This project upgrades the previous e-commerce website by adding a real backend, MongoDB database, user registration, login, and order management.

**This project uses the same reference site as Assignment 2.**

## Technologies Used

- HTML
- CSS
- Bootstrap
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js

## Project Structure

- `client/` - Frontend website
- `server/` - Backend application
- `server/models/` - Database models
- `server/routes/` - API routes
- `server/config/` - Database connection
- `server/middleware/` - Authentication middleware

## Database

Database: `russetDB`

Collection names:
- products
- users
- orders

MongoDB runs locally on port 27017.

## How to Run the Project

### 1. Start MongoDB

Make sure MongoDB Server is running.

### 2. Start the Backend

Open a terminal inside the `assignment-4/server` folder.

Run:

`npm.cmd install`

Then run:

`npm.cmd start`

The backend runs at:

`http://localhost:5000`

### 3. Open the Website

Open the `assignment-4/client` folder using VS Code Live Server.

Open `index.html` in the browser through Live Server.

## API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get one product |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |
| POST | /api/orders | Place an order |

## Security Features

- Passwords are hashed using Bcrypt.js.
- JWT is used for user authentication.
- Order placement is protected by authentication middleware.

## Assignment Deliverables

- Backend source code
- Updated frontend
- MongoDB database integration
- User registration and login
- Order placement functionality
- Completion PDF with API testing screenshot
