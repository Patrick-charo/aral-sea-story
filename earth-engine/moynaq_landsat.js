// Landsat true-colour composites around Moynaq, Aral Sea (mid-1980s vs 2025).
var box = ee.Geometry.Rectangle([58.3, 43.5, 59.5, 44.4]);

function maskClouds(img) {
  var qa = img.select('QA_PIXEL');
  var clear = qa.bitwiseAnd(1 << 1).eq(0)    // dilated cloud
    .and(qa.bitwiseAnd(1 << 3).eq(0))        // cloud
    .and(qa.bitwiseAnd(1 << 4).eq(0));       // cloud shadow
  return img.updateMask(clear);
}

function toReflectance(img) {
  return img.select('SR_B.').multiply(0.0000275).add(-0.2);
}

function landsat5(start, end) {
  return ee.ImageCollection('LANDSAT/LT05/C02/T1_L2')
    .filterBounds(box).filterDate(start, end)
    .filter(ee.Filter.calendarRange(7, 9, 'month'))
    .map(maskClouds).map(toReflectance)
    .select(['SR_B3', 'SR_B2', 'SR_B1'], ['red', 'green', 'blue']);
}

function landsat89(start, end) {
  var l8 = ee.ImageCollection('LANDSAT/LC08/C02/T1_L2');
  var l9 = ee.ImageCollection('LANDSAT/LC09/C02/T1_L2');
  return l8.merge(l9)
    .filterBounds(box).filterDate(start, end)
    .filter(ee.Filter.calendarRange(7, 9, 'month'))
    .map(maskClouds).map(toReflectance)
    .select(['SR_B4', 'SR_B3', 'SR_B2'], ['red', 'green', 'blue']);
}

var earlyCol = landsat5('1985-01-01', '1987-12-31');
var lateCol = landsat89('2025-01-01', '2025-12-31');
print('Early scenes (Landsat 5, Jul-Sep 1985-87):', earlyCol.size());
print('Late scenes (Landsat 8/9, Jul-Sep 2025):', lateCol.size());

var vis = {min: 0.02, max: 0.3, gamma: 1.2};
var early = earlyCol.median().clip(box).visualize(vis);
var late = lateCol.median().clip(box).visualize(vis);

Map.centerObject(box, 9);
Map.addLayer(early, {}, 'Mid-1980s');
Map.addLayer(late, {}, '2025');

var opts = {region: box, dimensions: 1600, crs: 'EPSG:3857', format: 'jpg'};
print('Download mid-1980s image:', early.getThumbURL(opts));
print('Download 2025 image:', late.getThumbURL(opts));