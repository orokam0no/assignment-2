const express = require('express');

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

module.exports = app;