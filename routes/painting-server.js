const { paintings, jsonMessage } = require('../server-helper.js');
//File for getting painting related data.

//Generic get request on entire data
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {
        resp.json(paintings);
    });
};

//Searches for a painting based on a given painting ID.
const handlePaintingById = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(obj => obj.paintingID === idToFind);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Painting with ID ${req.params.id} not found`));
        }
    });
};

//Searches for a painting by gallery ID
const handlePaintingsByGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(obj => obj.gallery.galleryID === idToFind);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found for gallery ID ${req.params.id}`));
        }
    });
};

//Handles painting search based on an artist ID parameter
const handlePaintingsByArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const idToFind = Number(req.params.id);
        const matches = paintings.filter(obj => obj.artist.artistID === idToFind);

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found for artist ID ${req.params.id}`));
        }
    });
};

//Get all paintings based on the min/max bound on /api/painting/year/:min/:max
const handlePaintingsByYear = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const minYear = Number(req.params.min);
        const maxYear = Number(req.params.max);
        const matches = paintings.filter(
            obj => obj.yearOfWork >= minYear && obj.yearOfWork <= maxYear
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found between ${minYear} and ${maxYear}`));
        }
    });
};

//Gets all paintings with a matching string in their title
const handlePaintingsByTitle = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const textToFind = req.params.text.toLowerCase();
        const matches = paintings.filter(
            obj => obj.title.toLowerCase().includes(textToFind)
        );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found whose title includes: ${req.params.text}`));
        }
    });
};

//Function to filter a get on a color based on a name parameter
const handlePaintingsByColor = (app) => {
    app.get('/api/painting/color/:name', (req, resp) => {
        const colorToFind = req.params.name.toLowerCase();
        const matches = paintings.filter(obj =>
            obj.details.annotation.dominantColors.filter( 
                //A double filter, filter through paintings first, then filter if they have
                //the right color string inside the dominantColors array. If it doesnt have a match
                // in dominantColors, return nothing, which causes paintings.filter to not add it.
                c => c.name.toLowerCase() === colorToFind).length > 0
            );

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No paintings found with color: ${req.params.name}`));
        }
    });
};

module.exports = {
    handleAllPaintings,
    handlePaintingById,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle,
    handlePaintingsByColor
};