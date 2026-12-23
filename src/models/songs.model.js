const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const file = path.join(__dirname, '../../data/songs.json');

async function readSongs() {
    try {
        const data = await fs.readFile(file, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        if (err.code === 'ENOENT') {
            await fs.mkdir(path.dirname(file), { recursive: true });
            await saveSongs([]);
            return [];
        }
        throw err;
    }
}

async function saveSongs(songs) {
    await fs.writeFile(file, JSON.stringify(songs, null, 2));
}

function getFields(body) {
    const result = {};

    for (const field of ['title', 'artist', 'genre', 'durationSec']) {
        if (Object.hasOwn(body, field)) {
            result[field] = body[field];
        }
    }

    return result;
}

function validate(body, partial = false) {
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Body must be a JSON object'];
    }

    for (const field of ['title', 'artist', 'genre']) {
        if (!partial || Object.hasOwn(body, field)) {
            if (typeof body[field] !== 'string' ||
                body[field].trim() === '') {
                errors.push(`${field} must be a non-empty string`);
            }
        }
    }

    if (!partial || Object.hasOwn(body, 'durationSec')) {
        if (!Number.isInteger(body.durationSec) ||
            body.durationSec <= 0) {
            errors.push('durationSec must be a positive integer');
        }
    }

    return errors;
}

async function getAll(artist) {
    const songs = await readSongs();

    if (artist !== undefined) {
        return songs.filter(song =>
            song.artist.toLowerCase() === String(artist).toLowerCase()
        );
    }

    return songs;
}

async function getById(id) {
    const songs = await readSongs();
    return songs.find(song => song.id === id);
}

async function create(body) {
    const songs = await readSongs();
    const now = new Date().toISOString();

    const song = {
        id: randomUUID(),
        ...getFields(body),
        createdAt: now,
        updatedAt: now
    };

    songs.push(song);
    await saveSongs(songs);

    return song;
}

async function update(id, body, partial = false) {
    const songs = await readSongs();
    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        return null;
    }

    const oldSong = songs[index];

    songs[index] = {
        ...(partial ? oldSong : {}),
        ...getFields(body),
        id: oldSong.id,
        createdAt: oldSong.createdAt,
        updatedAt: new Date().toISOString()
    };

    await saveSongs(songs);

    return songs[index];
}

async function remove(id) {
    const songs = await readSongs();
    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        return false;
    }

    songs.splice(index, 1);
    await saveSongs(songs);

    return true;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    validate
};