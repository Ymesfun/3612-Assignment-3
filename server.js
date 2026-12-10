const express = require('express');
const app = express();

//Logic handled in respective routes, server.js just joins everything together.
const artistRouter = require('./routes/artist-server.js');
artistRouter.handleAllArtists(app);
artistRouter.handleArtistsByCountry(app);

const galleryRouter = require('./routes/gallery-server.js');
galleryRouter.handleAllGalleries(app);
galleryRouter.handleGalleriesByCountry(app);

const paintingRouter = require('./routes/painting-server.js');
paintingRouter.handleAllPaintings(app);
paintingRouter.handlePaintingById(app);
paintingRouter.handlePaintingsByGallery(app);
paintingRouter.handlePaintingsByArtist(app);
paintingRouter.handlePaintingsByYear(app);
paintingRouter.handlePaintingsByTitle(app);
paintingRouter.handlePaintingsByColor(app);

const port = 8080;
app.listen(port, () => {
    console.log(`Server running at port=${port}`);
});
