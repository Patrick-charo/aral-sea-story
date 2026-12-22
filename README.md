# The Aral Sea: Anatomy of a Vanishing Lake

An interactive scroll story and data visualisation of the Aral Sea, built from satellite imagery, surface-water data and climate data. It follows the sea from its decline to the partial recovery of the North Aral, with every factual claim tied to a cited source.

**Live site:** https://aral-sea-story.pcharo60.workers.dev/

## What it contains

- **Scroll story:** five chapters (Before, The cause, The collapse, The consequences, The recovery). The map flies to a new place and date as each chapter appears.
- **Before/after slider:** NASA satellite imagery from August 2000 against August 2025.
- **Water-area chart:** yearly surface-water area, 1984 to 2021.
- **Climate chart:** yearly temperature, precipitation and snowfall for the lake region, the Pamir and the Tien Shan, 1984 to 2021.
- **Cover page:** a full-screen opening with the 1964 reconnaissance photograph and three headline figures from the analysis, with animated numbers and a scroll progress bar.
- **Methodology, limitations and sources** sections on the page.
- **Historical imagery:** a 1964 reconnaissance photograph (NASA Earth Observatory) and Landsat views of Moynaq, mid-1980s and 2025. The script is in `earth-engine/moynaq_landsat.js`.

## Data

| Data | Source | Used for |
|---|---|---|
| Yearly surface-water classification, 1984 to 2021 | JRC Global Surface Water (Pekel et al., 2016), via Google Earth Engine | Water-area chart |
| MODIS Terra true-colour imagery | NASA GIBS | Story map and slider |
| Chapter facts | NASA Earth Observatory, IWMI, Eos, Bartrem et al. (2025) | Chapter text |
| Yearly temperature, precipitation and snowfall, 1984 to 2021 | ERA5-Land (Muñoz-Sabater et al., 2021), via Google Earth Engine | Climate chart |
| Landsat 5, 8 and 9 surface reflectance | USGS EROS Center, via Google Earth Engine | Moynaq images |

The full reference list is at the bottom of the live page.

## How the water-area numbers were made

1. In Google Earth Engine, the area of pixels classed as seasonal or permanent water was summed for each year inside a rectangle (57.5°E to 62.5°E, 43.0°N to 47.5°N) at 300 m scale.
2. The area with no satellite observation was calculated for each year too.
3. Years with more than 10,000 km² unobserved (1984, 1985, 1988, 1995 and 1997) are left out of the chart line. The next-highest year has about 6,000 km² unobserved, so any cut-off between about 6,100 and 11,200 km² excludes the same five years.
4. The results are in `data/aral_water_area_v2.csv`. The Earth Engine script is in `earth-engine/aral_water_area.js`.

## How the climate numbers were made

Yearly mean temperature and total precipitation and snowfall were averaged over three boxes (lake region, Pamir, Tien Shan) from ERA5-Land monthly data, at about 11 km scale. The script is in `earth-engine/aral_climate.js` and the output is `data/aral_climate.csv`.

## How the Moynaq images were made

July to September scenes were cloud-masked and combined into median composites for a box around Moynaq: 33 Landsat 5 scenes from 1985 to 1987 and 60 Landsat 8 and 9 scenes from 2025. They are exported at about 60 m per pixel and shown as overlays on the story map. Each image shows typical summer conditions, not a single day. The script is in `earth-engine/moynaq_landsat.js`.

## Limitations

- The rectangle includes more than the sea (for example river channels and wetlands) and counts seasonal water, so the chart shows water in the region, not the sea's exact area.
- The water data ends in 2021.
- The scrolling and slider maps start in 2000. Earlier views are a 1964 photograph and 1985 to 1987 Landsat composites, and neither shows the sea in 1960.
- Clouds can leave gaps on single days.
- Climate values come from ERA5-Land, a model-based reanalysis with pixels about 11 km across, not direct measurements. Snowfall is not river flow, and the three boxes are rough areas drawn by the author. Comparing decade averages does not show a steady trend.
- Chapter 4 describes a link between dust and respiratory problems, not a proven cause. Few studies have investigated the health hazards in the region.

## Built with

HTML, CSS and JavaScript, with MapLibre GL JS (map), maplibre-gl-compare (slider), Chart.js (charts), Google Earth Engine (data processing), Zotero (references), and Cloudflare (hosting).

## Acknowledgments

NASA asks users of GIBS to include this acknowledgment: "We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS)."

## Author

Patrick Charo. Environmental science student. Contact: https://patrick-charo.pcharo60.workers.dev/