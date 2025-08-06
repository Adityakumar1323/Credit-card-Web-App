// Filename: server.js
// Description: A simple Node.js Express server to connect the React frontend to the MongoDB Atlas database.

// --- How to set up and run this server ---
// 1. Create a new folder for your backend (e.g., "financify-backend").
// 2. Inside that folder, run `npm init -y`.
// 3. Install the necessary packages by running: `npm install express mongodb cors dotenv`
// 4. Create a file named `.env` in the same folder. Inside it, add your MongoDB connection string like this:
//    MONGO_URI="mongodb+srv://<username>:<password>@your-cluster-url..."
// 5. Place this code in a file named `server.js`.
// 6. Run the server from your terminal: `node server.js`
// 7. The server will start on http://localhost:5000.

import express from 'express';
import { MongoClient } from 'mongodb';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// --- Configuration ---
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI; // Your Atlas connection string from the .env file
const DB_NAME = 'financifyDB';
const COLLECTION_NAME = 'users';

// --- Middleware ---
app.use(cors()); // Allows your React app (on a different port) to communicate with this server
app.use(express.json()); // Allows the server to understand JSON data sent from the frontend

// --- Database Variable ---
// This will be assigned after we connect to the database.
let db;

// --- API Routes ---

// A simple test route to make sure the server is running
app.get('/', (req, res) => {
  res.send('Financify Backend API is running!');
});

/**
 * @route   POST /api/verify-kyc
 * @desc    Verify user's PAN and Aadhaar against the database
 * @access  Public
 */
app.post('/api/verify-kyc', async (req, res) => {
  try {
    // 1. Get the PAN and Aadhaar from the request body sent by the React app
    const { pan, aadhaar } = req.body;

    // Basic validation
    if (!pan || !aadhaar) {
      return res.status(400).json({ success: false, message: 'PAN and Aadhaar are required.' });
    }

    // 2. Find the user in the database
    const usersCollection = db.collection(COLLECTION_NAME);
    const user = await usersCollection.findOne({ pan: pan, aadhaar: aadhaar });

    // 3. Send the response back to the React app
    if (user) {
      // User found, send back their data
      console.log(`Verification successful for PAN: ${pan}`);
      res.status(200).json({ success: true, message: 'Verification successful', user: user });
    } else {
      // User not found
      console.log(`Verification failed for PAN: ${pan}`);
      res.status(404).json({ success: false, message: 'Details not found. Please check your PAN/Aadhaar and try again.' });
    }
  } catch (error) {
    console.error('Error during KYC verification:', error);
    res.status(500).json({ success: false, message: 'Server error during verification.' });
  }
});


// --- Function to Start the Server ---
async function startServer() {
  try {
    // 1. Connect to the database first
    const client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME); // Assign the database connection to our `db` variable
    console.log(`Successfully connected to MongoDB database: ${DB_NAME}`);

    // 2. Only after a successful connection, start the Express server
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1); // Exit the process if the database connection fails on startup
  }
}

// --- Run the Start Function ---
startServer();
