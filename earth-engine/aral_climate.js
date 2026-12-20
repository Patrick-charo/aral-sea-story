// Yearly climate for three regions, 1984-2021, from ERA5-Land monthly data (Muñoz-Sabater et al., 2021).
// Run in the Google Earth Engine Code Editor, then export the table to Drive.
var lake = ee.Geometry.Rectangle([57.5, 43.0, 62.5, 47.5]);
var pamir = ee.Geometry.Rectangle([70.0, 36.5, 75.0, 39.5]);
var tienshan = ee.Geometry.Rectangle([72.0, 40.5, 79.0, 42.5]);

var era = ee.ImageCollection('ECMWF/ERA5_LAND/MONTHLY_AGGR');

var rows = ee.List.sequence(1984, 2021).map(function(y) {
  var yr = era.filter(ee.Filter.calendarRange(y, y, 'year'));

  // One image per year: mean temperature (K -> C), summed precipitation and snowfall (m -> mm)
  var img = yr.select('temperature_2m').mean().subtract(273.15).rename('temp_c')
    .addBands(yr.select('total_precipitation_sum').sum().multiply(1000).rename('precip_mm'))
    .addBands(yr.select('snowfall_sum').sum().multiply(1000).rename('snow_mm'));

  function stats(geom) {
    return img.reduceRegion({
      reducer: ee.Reducer.mean(),
      geometry: geom,
      scale: 11132,
      maxPixels: 1e9
    });
  }
  var l = stats(lake), p = stats(pamir), t = stats(tienshan);

  return ee.Feature(null, {
    year: y,
    lake_temp_c: l.get('temp_c'), lake_precip_mm: l.get('precip_mm'), lake_snow_mm: l.get('snow_mm'),
    pamir_temp_c: p.get('temp_c'), pamir_precip_mm: p.get('precip_mm'), pamir_snow_mm: p.get('snow_mm'),
    tienshan_temp_c: t.get('temp_c'), tienshan_precip_mm: t.get('precip_mm'), tienshan_snow_mm: t.get('snow_mm')
  });
});

var fc = ee.FeatureCollection(rows);

Export.table.toDrive({
  collection: fc,
  description: 'aral_climate',
  fileFormat: 'CSV'
});