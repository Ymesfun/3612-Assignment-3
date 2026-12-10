# Paintings Data API

## Overview
This project is an API for querying painting related data - more specifically, artists, galleries, and paintings within our .json files. The data is returned in .json format.

## Built with
**Node JS:**  JS runtime

**Express:** Routing

**Vercel:** For deployment - [url](url)

## API Endpoints
| Column 1 | Column 2 |
| :--- | :--- |
| `/api/paintings` | Returns JSON for all paintings |
| `/api/painting/id` | Returns the JSON for a painting if a painting with a matching id exists |
| `/api/painting/gallery/id` | Returns JSON for the paintings whose gallery id matches with the provided ID parameter |
| `/api/painting/artist/id`| Returns JSON for the paintings whose artist id matches the query id |
| `/api/painting/year/min/max`| Returns all paintings whos year of work is between min and max |
| `api/painting/title/text`| Returns JSON for the painting which has a match with the text string somewhere in its title |
| `/api/painting/color/name` | Returns JSON for the paintings that have a matching color with the provided hex color value |
| `/api/artists` | Returns JSON for all artists |
| `/api/artists/country` | Query Parameter that returns JSON for all artists from the specified country  |
| `/api/galleries` | Returns JSON for all galleries | 
| `/api/galleries/country` |Returns JSON for all galleries from the specified country|

## Test Links
* [/api/paintings
](url)
* [/api/painting/433](url)
* [/api/painting/43374534856
](url)
* [/api/painting/artist/43374534856
](url)
* [/api/painting/year/1850/1900
](url)
* [/api/painting/year/2200/2400
](url)
* [/api/painting/title/self
](url)
* [/api/painting/title/dfjkghdfkgh
](url)
* [/api/painting/color/NAPA
](url)
* [/api/painting/color/coffee%20bean
](url)
* [/api/painting/color/kcvhvxchbkcj
](url)
* [/api/artists
](url)
* [/api/artists/Netherlands
](url)
* [/api/artists/sdfjjsdf
](url)
* [/api/galleries](url)
* [/api/galleries/france](url)
* [/api/galleries/kcvhvxchbkcj](url)