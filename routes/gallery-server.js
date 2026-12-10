const { galleries, jsonMessage } = require('../server-helper.js');
//File for gallery related queries.

//Generic get all gallery request
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {
        resp.json(galleries);
    });
};

//Handle by country parameter
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {
        const countryToFind = req.params.country.toLowerCase();
        const matches = galleries.filter(
            obj => obj.GalleryCountry.toLowerCase() === countryToFind
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No galleries found for country: ${req.params.country}`));
        }
    });
};

module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};