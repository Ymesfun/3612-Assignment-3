# Paintings Data API

## Overview
This project is an API for querying painting related data - more specifically, artists, galleries, and paintings within our .json files. The data is returned in .json format.

## Built with
**Node JS:** JS runtime

**Express:** Routing

**Vercel:** For deployment - [https://3612-a3.vercel.app](https://3612-a3.vercel.app)

## API Endpoints
| API Endpoint | Description |
| :--- | :--- |
| `/api/paintings` | Returns JSON for all paintings |
| `/api/painting/id` | Returns the JSON for a painting if a painting with a matching id exists |
| `/api/painting/gallery/id` | Returns JSON for the paintings whose gallery id matches with the provided ID parameter |
| `/api/painting/artist/id` | Returns JSON for the paintings whose artist id matches the query id |
| `/api/painting/year/min/max` | Returns all paintings whose year of work is between min and max |
| `/api/painting/title/text` | Returns JSON for the painting which has a match with the text string somewhere in its title |
| `/api/painting/color/name` | Returns JSON for the paintings that have a matching color with the provided color name |
| `/api/artists` | Returns JSON for all artists |
| `/api/artists/country` | Query Parameter that returns JSON for all artists from the specified country |
| `/api/galleries` | Returns JSON for all galleries |
| `/api/galleries/country` | Returns JSON for all galleries from the specified country |

## Test Links
- [/api/paintings](https://3612-a3.vercel.app/api/paintings)
- [/api/painting/433](https://3612-a3.vercel.app/api/painting/433)
- [/api/painting/43374534856](https://3612-a3.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://3612-a3.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://3612-a3.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://3612-a3.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://3612-a3.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://3612-a3.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://3612-a3.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://3612-a3.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://3612-a3.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://3612-a3.vercel.app/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://3612-a3.vercel.app/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://3612-a3.vercel.app/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://3612-a3.vercel.app/api/artists)
- [/api/artists/Netherlands](https://3612-a3.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://3612-a3.vercel.app/api/artists/sdfjjsdf)
- [/api/galleries](https://3612-a3.vercel.app/api/galleries)
- [/api/galleries/france](https://3612-a3.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://3612-a3.vercel.app/api/galleries/kcvhvxchbkcj)