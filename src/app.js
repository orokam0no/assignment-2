const express = require('express');
const songsRoutes = require('./routes/songs.routes');
const logger = require('./middleware/logger');

const {
    notFound,
    errorHandler
} = require('./middleware/errorHandler');

const app = express();

app.use(logger);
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

app.use(notFound);
app.use(errorHandler);

module.exports = app;