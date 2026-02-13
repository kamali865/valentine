const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// This tells the server to just look in the same folder as this script
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    // This sends the file from the current folder
    res.sendFile(path.join(__dirname, 'valentine.html'));
});

app.listen(PORT, () => {
    console.log(`\n❤️  Surprise Server is LIVE!`);
    console.log(`👉 Open your browser to: http://localhost:3000 \n`);
});