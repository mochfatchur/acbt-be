// save as server.js
const express = require('express');
const app = express();
app.use(express.json());

app.post('/commit-event', (req, res) => {
    console.log('Commit event:', req.body);
    res.send('OK');
});

app.post('/push-event', (req, res) => {
    console.log('Push event:', req.body);
    res.send('OK');
});

app.post('/acbt/commit-log', (req, res) => {
    const { task } = req.body;

    console.log('--- ACBT TASK RECEIVED ---');
    console.log('Task:', task);
    console.log('---------------------------');

    res.json({ success: true });
});


app.listen(3000, () => console.log('API listening on port 3000'));
