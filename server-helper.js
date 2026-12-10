//File Purpose: A Helper to give an easily accessible location to get useful/core utilities and modules.
//used for loading all of the json files and distributing it to routes.

const fs = require('fs');
const path = require('path');

// basic func for handling loading files given a filename (technically minimizes code duplication!)
const loadJson = (filename) => {
    const jsonPath = path.join(__dirname, 'data', filename);
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(jsonData);
};

//Loading data at the helper level for the routes.
const artists = loadJson('artists.json');
const galleries = loadJson('galleries.json');
const paintings = loadJson('paintings-nested.json');

// Error message handler
const jsonMessage = (msg) => {
    return { message: msg };
};

module.exports = { artists, galleries, paintings, jsonMessage };