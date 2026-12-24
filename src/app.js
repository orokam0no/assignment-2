const express = require('express');
const songsRoutes = require('./routes/songs.routes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        name: 'Assylkhan Yessenbek',
        group: 'SE-2536',
        variant: 7,
        resource: 'Songs',
        endpoints: [
            'GET /api/songs',
            'GET /api/songs/:id',
            'POST /api/songs',
            'PUT /api/songs/:id',
            'PATCH /api/songs/:id',
            'DELETE /api/songs/:id'
        ]
    });
});

app.use('/api/songs', songsRoutes);

module.exports = app;