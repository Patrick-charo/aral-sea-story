# The Aral Sea: Anatomy of a Vanishing Lake

An interactive scroll story and data visualisation of the Aral Sea, built from satellite imagery and surface-water data. It follows the sea from its decline to the partial recovery of the North Aral, with every factual claim tied to a cited source.

**Live site:** https://aral-sea-story.netlify.app/

## What it contains

- **Scroll story:** five chapters (Before, The cause, The collapse, The consequences, The recovery). The map flies to a new place and date as each chapter appears.
- **Before/after slider:** NASA satellite imagery from August 2000 against August 2025.
- **Water-area chart:** yearly surface-water area, 1984 to 2021.
- **Methodology, limitations and sources** sections on the page.

## Data

| Data | Source | Used for |
|---|---|---|
| Yearly surface-water classification, 1984 to 2021 | JRC Global Surface Water (Pekel et al., 2016), via Google Earth Engine | Water-area chart |
| MODIS Terra true-colour imagery | NASA GIBS | Story map and slider |
| Chapter facts | NASA Earth Observatory, IWMI, Eos, Bartrem et al. (2025) | Chapter text |

The full reference list is at the bottom of the live page.

## How the water-area numbers were made

1. In Google Earth Engine, the area of pixels classed as seasonal or permanent water was summed for each year inside a rectangle (57.5°E to 62.5°E, 43.0°N to 47.5°N) at 300 m scale.
2. The area with no satellite observation was calculated for each year too.
3. Years with more than 10,000 km² unobserved (1984, 1985, 1988, 1995 and 1997) are left out of the chart line. The next-highest year has about 6,000 km² unobserved, so any cut-off between about 6,100 and 11,200 km² excludes the same five years.
4. The results are in `data/aral_water_area_v2.csv`. The Earth Engine script is in `earth-engine/aral_water_area.js`.

## Limitations

- The rectangle includes more than the sea (for example river channels and wetlands) and counts seasonal water, so the chart shows water in the region, not the sea's exact area.
- The water data ends in 2021.
- The satellite maps start in 2000, so they cannot show the sea in 1960.
- Clouds can leave gaps on single days.
- Chapter 4 describes a link between dust and respiratory problems, not a proven cause. Few studies have investigated the health hazards in the region.

## Built with

HTML, CSS and JavaScript, with MapLibre GL JS (map), maplibre-gl-compare (slider), Chart.js (chart), Google Earth Engine (data processing), Zotero (references), and Netlify (hosting).

## Run it locally

Open the folder in VS Code and start a local server (for example the Live Server extension). Opening `index.html` by double-clicking will not work, because the browser blocks the chart from reading the CSV file.

## Acknowledgments

We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS).

## Author

PATRICK CHARO. Environmental science student. Contact: Pcharo60@gmail.com