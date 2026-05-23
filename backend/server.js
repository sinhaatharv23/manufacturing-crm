//backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); //Load environment variables from .env file for secure configuration management
//Import the modular routing tree we just configured
const leadRoutes = require('./routes/leadRoutes');
const app = express();

/**
 * PRODUCTION INTERCEPTOR MIDDLEWARES
 * cors: Allows the React client(running on port 5173) to securely communicate with this server.
 * express.json(): Automatically parses incoming raw request payloads into standard JavaScript JSON objects.
 */
app.use(cors());
app.use(express.json());

/**
 * SYSTEM APPLICATION API ENDPOINTS MOUNTING
 * Binds our custom routes under the global base path '/api/leads'.
 * All pipeline network operations will start from: http://localhost:5000/api/leads
 */
app.use('/api/leads', leadRoutes);

//Base Route - Used for server health testing check loops
app.get('/', (req, res) => {
    res.send('Manufacturing CRM Backend is operational');
});

//Configure system connection gateway port numbers
const PORT = process.env.PORT || 5000; //Allows dynamic port assignment for deployment environments

/**
 * DATABASE LINKAGE AND RUN ROUTINE
 * Connects to MongoDB first. Once the cloud or local storage engine answers successfully,
 * the server officially spins up and listens to ports for incoming data packets.
 */
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Database connection established successfully');
        //Starts listening for client calls only after database confirms connection
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error.message);
    });
