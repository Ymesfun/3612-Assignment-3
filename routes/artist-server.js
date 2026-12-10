const { artists, jsonMessage } = require('../server-helper.js');
//File that is a basic API handler for artist (Getting all artists and with country as a query parameter)
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

const handleArtistsByCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = artists.filter(
            obj => obj.Nationality.toLowerCase() === countryToFind
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found for country: ${req.params.country}`));
        }
    });
};

module.exports = {
    handleAllArtists,
    handleArtistsByCountry
};