// Aral Sea water area by year, from JRC Global Surface Water (Pekel et al., 2016).
// Run in the Google Earth Engine Code Editor, then export the table to Drive.
var aoi = ee.Geometry.Rectangle([57.5, 43.0, 62.5, 47.5]);
var yearly = ee.ImageCollection('JRC/GSW1_4/YearlyHistory');

var features = ee.List.sequence(1984, 2021).map(function(y) {
  var img = yearly.filter(ee.Filter.eq('year', y)).first().select('waterClass');
  var pix = ee.Image.pixelArea();

  var water = img.gte(2).multiply(pix);        // seasonal + permanent water
  var nodata = img.eq(0).multiply(pix);        // no observation

  var stats = water.addBands(nodata).reduceRegion({
    reducer: ee.Reducer.sum(),
    geometry: aoi,
    scale: 300,
    maxPixels: 1e10
  });

  return ee.Feature(null, {
    year: y,
    area_km2: ee.Number(stats.get('waterClass')).divide(1e6),
    nodata_km2: ee.Number(stats.get('waterClass_1')).divide(1e6)
  });
});

Export.table.toDrive({
  collection: ee.FeatureCollection(features),
  description: 'aral_water_area_v2',
  fileFormat: 'CSV'
});