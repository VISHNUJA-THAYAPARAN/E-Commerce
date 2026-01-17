// Load environment variables FIRST (MUST be at the top)
require('dotenv').config({ path: './config/config.env' });

const app = require('./app');
const connectDatabase = require('./config/database');

// Connect to MongoDB
connectDatabase();

// Start server
const server = app.listen(process.env.PORT, () => {
    console.log(`Server listening to the port ${process.env.PORT} in ${process.env.NODE_ENV} mode`);
});

// Handle unhandled Promise errors
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    console.log('Shutting down the server due to unhandled promise rejection');
    server.close(() => process.exit(1));
});

// Handle synchronous errors
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    console.log('Shutting down the server due to uncaught exception');
    server.close(() => process.exit(1));
});
