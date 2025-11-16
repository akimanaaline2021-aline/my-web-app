// Import Express
const express = require('express');
const app = express();

// Default Home Route
app.get('/', (req, res) => {
    res.send("Home Page");
});

// NEW /about Route
app.get('/about', (req, res) => {
    res.send("About Page");
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

