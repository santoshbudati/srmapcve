var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LINE_QGIS_1 = new ol.format.GeoJSON();
var features_LINE_QGIS_1 = format_LINE_QGIS_1.readFeatures(json_LINE_QGIS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LINE_QGIS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LINE_QGIS_1.addFeatures(features_LINE_QGIS_1);
var lyr_LINE_QGIS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LINE_QGIS_1, 
                style: style_LINE_QGIS_1,
                popuplayertitle: 'LINE_QGIS',
                interactive: true,
                title: '<img src="styles/legend/LINE_QGIS_1.png" /> LINE_QGIS'
            });
var format_SRMAP_TOWERS_2 = new ol.format.GeoJSON();
var features_SRMAP_TOWERS_2 = format_SRMAP_TOWERS_2.readFeatures(json_SRMAP_TOWERS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SRMAP_TOWERS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SRMAP_TOWERS_2.addFeatures(features_SRMAP_TOWERS_2);
var lyr_SRMAP_TOWERS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SRMAP_TOWERS_2, 
                style: style_SRMAP_TOWERS_2,
                popuplayertitle: 'SRMAP_TOWERS',
                interactive: true,
                title: '<img src="styles/legend/SRMAP_TOWERS_2.png" /> SRMAP_TOWERS'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_LINE_QGIS_1.setVisible(true);lyr_SRMAP_TOWERS_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_LINE_QGIS_1,lyr_SRMAP_TOWERS_2];
lyr_LINE_QGIS_1.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_SRMAP_TOWERS_2.set('fieldAliases', {'id': 'id', 'TOWER_NAME': 'TOWER_NAME', });
lyr_LINE_QGIS_1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_SRMAP_TOWERS_2.set('fieldImages', {'id': 'TextEdit', 'TOWER_NAME': 'TextEdit', });
lyr_LINE_QGIS_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', });
lyr_SRMAP_TOWERS_2.set('fieldLabels', {'id': 'no label', 'TOWER_NAME': 'no label', });
lyr_SRMAP_TOWERS_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});