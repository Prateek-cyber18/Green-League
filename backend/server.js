// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Loads .env variables

// Initialize the app
const app = express();
const PORT = process.env.PORT || 5001;

// --- Middleware ---
app.use(cors());
// Allow larger payloads for Base64 images
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// --- API Routes ---
app.use('/api/auth', require('./routes/authRoutes'));
// Add any other routes you have, like for quizzes, etc.
// app.use('/api/quizzes', require('./routes/quizRoutes'));

// 🌱 --- Plant Identification Route ---
app.post('/api/identify', async (req, res) => {
    try {
        const { imageBase64 } = req.body;
        if (!imageBase64) {
          console.log("Image not received");
            return res.status(400).json({ message: "No image data provided." });
        }

        // CORRECT API Endpoint for Plant.id v3
        const apiResponse = await fetch('https://plant.id/api/v3/identification', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Api-Key': process.env.PLANT_ID_KEY, // Make sure this is in your .env file
            },
            body: JSON.stringify({
                images: [imageBase64],
                // Request specific details to be returned
                plant_details: ['common_names', 'url', 'wiki_description'],
            }),
        });
        
        if (!apiResponse.ok) {
            // If the API returns a non-200 status, log the error and forward it
            const errorData = await apiResponse.json();
            console.error('❌ Plant.id API Error:', errorData);
            return res.status(apiResponse.status).json({ message: "Failed to identify plant.", details: errorData });
        }
        
        const data = await apiResponse.json();
        res.json(data);

    } catch (error) {
        console.error('❌ Server Error during plant identification:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// --- Database Connection ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Successfully connected to MongoDB.'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// --- Start the server ---
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
