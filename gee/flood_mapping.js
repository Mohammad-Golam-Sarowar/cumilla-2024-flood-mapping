
// Project: Cumilla 2024 Flood Mapping
// Step 1: Identify Bangladesh administrative boundaries

var districts = ee.FeatureCollection(
  'projects/geotech-lab3-sarowar/assets/bangladesh_admin3'
);

var bangladesh = districts.filter(
  ee.Filter.eq('adm0_name', 'Bangladesh')
);
print('Country Values:', districts.aggregate_histogram('adm0_name'));
print('First Feature Properties:', districts.first());
print('All Property Names:', districts.first().propertyNames());

print('Bangladesh District Names:',
      bangladesh.aggregate_array('adm2_name'));


// Step 2: Select and display Comilla District boundary

var comilla = bangladesh.filter(
  ee.Filter.eq('adm2_name', 'Cumilla')
);

var comillaBoundary = comilla.geometry().dissolve();

Map.centerObject(comilla, 9);

Map.addLayer(
  comillaBoundary,
  {color: 'red'},
  'Comilla District Boundary'
);

print('Selected District:', comilla);

print('Boundary Area (sq. km):',
      comillaBoundary.area().divide(1000000));

var sentinel1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(comillaBoundary)
  .filterDate('2024-08-20', '2024-09-16')
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains(
    'transmitterReceiverPolarisation', 'VV'
  ))
  .filter(ee.Filter.listContains(
    'transmitterReceiverPolarisation', 'VH'
  ));

print('Sentinel-1 Image Count:',
      sentinel1.size());

print('Available Sentinel-1 Images:',
      sentinel1.aggregate_array('system:time_start'));
      
// Check pre-flood Sentinel-1 image availability

var preFlood = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(comillaBoundary)
  .filterDate('2024-03-20', '2024-05-11')
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains(
    'transmitterReceiverPolarisation', 'VV'
  ));

print('Pre-flood Sentinel-1 Image Count:', preFlood.size());

print('Pre-flood Image Dates:',
  preFlood.aggregate_array('system:time_start'));
  

// DAY 2 - STEP 1: Pre-flood SAR Composite

var preFloodComposite = preFlood
  .select('VV')
  .median()
  .clip(comillaBoundary);

Map.addLayer(
  preFloodComposite,
  {min: -25, max: 0},
  'Pre-flood SAR Composite (VV)'
);

print('Pre-flood Composite:', preFloodComposite);


 // DAY 2 - STEP 2: Post-flood SAR Composite

var postFloodComposite = sentinel1
  .select('VV')
  .median()
  .clip(comillaBoundary);

Map.addLayer(
  postFloodComposite,
  {min: -25, max: 0},
  'Post-flood SAR Composite (VV)'
);

print('Post-flood Composite:', postFloodComposite);


 // DAY 2 - STEP 3: SAR Difference

var floodDifference = preFloodComposite
  .subtract(postFloodComposite)
  .rename('VV_Difference');

Map.addLayer(
  floodDifference,
  {min: -5, max: 5, palette: ['blue', 'white', 'red']},
  'Pre vs Post Flood Difference'
);

print('SAR Difference Image:', floodDifference);


 // DAY 2 - STEP 4: Initial Flood Change Mask

var floodChangeMask = floodDifference.gt(1.5);

Map.addLayer(
  floodChangeMask.selfMask(),
  {palette: ['00FFFF']},
  'Initial Flood Change Mask'
);

print('Initial Flood Change Mask:', floodChangeMask);

// DAY 2 - STEP 5: Permanent Water Mask

var waterOccurrence = ee.Image('JRC/GSW1_4/GlobalSurfaceWater')
  .select('occurrence');

var permanentWater = waterOccurrence.gte(90);

var refinedFloodMask = floodChangeMask.updateMask(
  permanentWater.not()
);

Map.addLayer(
  refinedFloodMask.selfMask(),
  {palette: ['00FFFF']},
  'Flood Change - Permanent Water Removed'
);

print('Refined Flood Change Mask:', refinedFloodMask);

// DAY 2 - STEP 6: Preliminary Flood Change Area

var pixelArea = ee.Image.pixelArea()
  .updateMask(refinedFloodMask);

var floodChangeArea = pixelArea.reduceRegion({
  reducer: ee.Reducer.sum(),
  geometry: comillaBoundary,
  scale: 10,
  maxPixels: 1e13
});

var areaSqKm = ee.Number(
  floodChangeArea.get('area')
).divide(1000000);

print('Preliminary Flood Change Area (sq. km):', areaSqKm);

// DAY 2 - STEP 7: Threshold Sensitivity Check

var thresholds = [1.0, 1.5, 2.0];

thresholds.forEach(function(threshold) {

  var testMask = floodDifference
    .gt(threshold)
    .updateMask(permanentWater.not());

  var testArea = ee.Image.pixelArea()
    .updateMask(testMask)
    .reduceRegion({
      reducer: ee.Reducer.sum(),
      geometry: comillaBoundary,
      scale: 10,
      maxPixels: 1e13
    });

  var areaKm2 = ee.Number(testArea.get('area'))
    .divide(1000000);

  print(
    'Threshold ' + threshold + ' dB — Area (sq. km):',
    areaKm2
  );

});


// DAY 3 - STEP 5: Check Cumilla Upazila Boundaries

var upazilas = ee.FeatureCollection(
  'projects/geotech-lab3-sarowar/assets/bangladesh_admin3'
);

var cumillaUpazilas = upazilas
  .filter(ee.Filter.eq('adm2_name', 'Cumilla'))
  .filter(ee.Filter.neq('adm3_name', 'Cumilla City Corporation'));

print('Cumilla Upazila Features:', cumillaUpazilas);
// DAY 3 - City Corporation Area Verification

var cumillaCityCorporation = upazilas.filter(
  ee.Filter.eq('adm2_name', 'Cumilla')
).filter(
  ee.Filter.eq('adm3_name', 'Cumilla City Corporation')
);

var cityFloodArea = ee.Image.pixelArea()
  .updateMask(refinedFloodMask)
  .reduceRegion({
    reducer: ee.Reducer.sum(),
    geometry: cumillaCityCorporation.geometry(),
    scale: 10,
    maxPixels: 1e13
  });

var cityFloodAreaKm2 = ee.Number(
  cityFloodArea.get('area', 0)
).divide(1000000);

print('Cumilla City Corporation Flood Change Area (sq. km):',
  cityFloodAreaKm2);

print('Upazila Names:',
  cumillaUpazilas.aggregate_array('adm3_name')
);

print('Upazila Count:', cumillaUpazilas.size());
// DAY 3 - Upazila-wise Flood Change Area Analysis

var upazilaFloodStats = cumillaUpazilas.map(function(feature) {

  var areaResult = ee.Image.pixelArea()
    .updateMask(refinedFloodMask)
    .reduceRegion({
      reducer: ee.Reducer.sum(),
      geometry: feature.geometry(),
      scale: 10,
      maxPixels: 1e13
    });

  var floodAreaKm2 = ee.Number(
    areaResult.get('area', 0)
  ).divide(1000000);

  return feature.set('Flood_Change_Area_km2', floodAreaKm2);

});

print('Upazila-wise Flood Change Area:', 
      upazilaFloodStats);

print('Total Upazila Count:', upazilaFloodStats.size());

print('Upazila Flood Area Table:',
      upazilaFloodStats.select([
        'adm3_name',
        'Flood_Change_Area_km2'
      ]));
// DAY 3 - STEP 2: Upazila-wise Spatial Distribution Map

var styledUpazilas = upazilaFloodStats.map(function(feature) {
  var area = ee.Number(feature.get('Flood_Change_Area_km2'));

  var fillColor = ee.String(ee.Algorithms.If(area.lt(5), 'ffffb2',
    ee.Algorithms.If(area.lt(10), 'fecc5c',
      ee.Algorithms.If(area.lt(15), 'fd8d3c',
        ee.Algorithms.If(area.lt(20), 'f03b20', 'bd0026')
      )
    )
  ));

  return feature.set('style', {
    color: '444444',
    width: 1,
    fillColor: fillColor
  });
});

Map.addLayer(
  styledUpazilas.style({styleProperty: 'style'}),
  {},
  'Upazila-wise Preliminary Flood Change Area'
);

Map.centerObject(cumillaUpazilas, 9);

// DAY 3 - STEP 3: Generate Map Thumbnail

var floodMapImage = ee.Image()
  .float()
  .paint(
    upazilaFloodStats,
    'Flood_Change_Area_km2'
  )
  .visualize({
    min: 0,
    max: 30,
    palette: [
      'ffffb2',
      'fecc5c',
      'fd8d3c',
      'f03b20',
      'bd0026'
    ]
  });

var boundaryImage = ee.Image()
  .byte()
  .paint(upazilaFloodStats, 1, 1)
  .visualize({
    palette: ['444444']
  });

var finalFloodMap = floodMapImage.blend(boundaryImage);

print('Final Upazila Flood Distribution Map:',
  ui.Thumbnail({
    image: finalFloodMap,
    params: {
      region: comillaBoundary,
      dimensions: 1200,
      format: 'png'
    }
  })
);

// DAY 3 - STEP 3: Before vs After Flood Comparison

var sarVisualization = {
  min: -25,
  max: 0,
  palette: ['000000', '555555', 'AAAAAA', 'FFFFFF']
};

// Pre-flood map
var preFloodMap = preFloodComposite.visualize(
  sarVisualization
);

print('Pre-Flood Sentinel-1 Map:',
  ui.Thumbnail({
    image: preFloodMap,
    params: {
      region: comillaBoundary,
      dimensions: 1200,
      format: 'png'
    }
  })
);

// Flood-period map
var postFloodMap = postFloodComposite.visualize(
  sarVisualization
);

print('Flood-Period Sentinel-1 Map:',
  ui.Thumbnail({
    image: postFloodMap,
    params: {
      region: comillaBoundary,
      dimensions: 1200,
      format: 'png'
    }
  })
);
// DAY 3 - STEP 4: District-level Preliminary Flood-Change Map

var floodChangeVisualization = refinedFloodMask
  .selfMask()
  .visualize({
    palette: ['00BFFF']
  });

var districtBoundaryImage = ee.Image()
  .byte()
  .paint(comillaBoundary, 1, 2)
  .visualize({
    palette: ['FFFFFF']
  });

var districtFloodMap = floodChangeVisualization.blend(
  districtBoundaryImage
);

print('Cumilla District Preliminary Flood-Change Map:',
  ui.Thumbnail({
    image: districtFloodMap,
    params: {
      region: comillaBoundary,
      dimensions: 1200,
      format: 'png'
    }
  })
);
