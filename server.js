const express = require('express');
const path = require('path');
const cors = require('cors'); // Import the cors module

const app = express();

app.use(cors()); // Enable CORS for all routes

app.use(express.static(__dirname + '/dist/'));

app.get('/*', function(req, res) {
    res.sendFile(path.join(__dirname + '/dist/index.html'));
});

app.listen(process.env.PORT || 8080);