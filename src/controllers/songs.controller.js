const model = require('../models/songs.model');

async function getAll(req, res) {
    const songs = await model.getAll(req.query.artist);
    res.json(songs);
}

async function getById(req, res) {
    const song = await model.getById(req.params.id);

    if (!song) {
        return res.status(404).json({
            error: 'Song not found'
        });
    }

    res.json(song);
}

async function create(req, res) {
    const errors = model.validate(req.body);

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const song = await model.create(req.body);
    res.status(201).json(song);
}

async function replace(req, res) {
    const errors = model.validate(req.body);

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const song = await model.update(
        req.params.id, req.body, false
    );

    if (!song) {
        return res.status(404).json({
            error: 'Song not found'
        });
    }

    res.json(song);
}

async function patch(req, res) {
    const errors = model.validate(req.body, true);

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const song = await model.update(
        req.params.id, req.body, true
    );

    if (!song) {
        return res.status(404).json({
            error: 'Song not found'
        });
    }

    res.json(song);
}

async function remove(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: 'Song not found'
        });
    }

    res.status(204).send();
}

module.exports = {
    getAll,
    getById,
    create,
    replace,
    patch,
    remove
};