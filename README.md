# GreenPulse Hotel Management System

GreenPulse Hotel Management System is a Node.js and Express-based hotel management web application. It provides customer registration and login, room/category browsing, booking requests, booking status tracking, and an admin panel for managing hotel data and booking requests.

## Features

### Customer

- View the hotel home page
- Create a customer account
- Login and logout
- Browse available room categories
- Submit booking requests
- Check booking status
- Delete booking requests
- View contact information

### Admin

- Admin login
- View pending booking requests
- Search hotel and booking data
- Add hotel room/category records
- Update room/category information
- Change booking status
- Logout

## Technologies Used

- Node.js
- Express.js
- EJS templates
- MySQL / MariaDB
- mysql2
- Express Session
- Body Parser
- Formidable
- Multer
- Bootstrap and custom CSS

## Project Structure

```text
GreenPulseHotel-Management-System/
├── app.js                 # Express application entry point
├── package.json            # Project scripts and dependencies
├── hotel.sql               # Database schema and sample data
├── controllers/            # User and admin application logic
├── routes/                 # User and admin routes
├── views/                  # EJS pages
│   ├── admin/
│   └── user/
├── public/                 # CSS, JavaScript, images, and other assets
├── .env.example            # Environment variable template
└── .gitignore              # Ignored local files and secrets
```

## Requirements

Install the following before running the project:

- Node.js and npm
- MySQL or MariaDB
- MySQL Workbench is recommended for database setup

## Installation

Clone the repository:

```bash
git clone https://github.com/alim04tech/GreenPulseHotel-Management-System.git
cd GreenPulseHotel-Management-System
```

Install dependencies:

```bash
npm install
```

## Database Setup

1. Start MySQL or MariaDB.
2. Create a database named `hotel`.
3. Import the `hotel.sql` file into the `hotel` database.
4. Verify that the following tables exist:

```text
admin
bookingstatus
category
user
```

Example SQL:

```sql
CREATE DATABASE hotel;
USE hotel;
```

You can import `hotel.sql` using MySQL Workbench or the MySQL command line.

## Environment Configuration

Create a local `.env` file in the project root. Do not upload this file to GitHub.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_NAME=hotel
DB_PORT=3306
```

Use the same MySQL password that you use to connect with MySQL Workbench. The `.env.example` file is provided as a safe template and does not contain a real password.

## Run the Application

Start the development server:

```bash
npm start
```

When the server starts successfully, open:

- Website: http://localhost:3000/
- User login: http://localhost:3000/login
- Admin panel: http://localhost:3000/admin

Stop the server with `Ctrl + C`.

## Demo Admin Account

The sample `hotel.sql` file contains a demo admin account:

```text
Username: admin
Password: admin
```

Change demo credentials before using the application in production.

## Security Notes

- Never upload `.env` to GitHub.
- Never place database passwords directly in source code.
- Change demo admin and database credentials before deployment.
- The sample SQL file contains demo data and should be reviewed before making the repository public.
- GitHub stores the source code but does not run the Node.js server or MySQL database automatically.

## License

This project is available for educational and personal use. Add an appropriate license before distributing it as an open-source project.
