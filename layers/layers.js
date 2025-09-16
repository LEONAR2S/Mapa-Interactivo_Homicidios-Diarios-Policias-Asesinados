var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_POLICASASESINADOS2018202420250829_1 = new ol.format.GeoJSON();
var features_POLICASASESINADOS2018202420250829_1 = format_POLICASASESINADOS2018202420250829_1.readFeatures(json_POLICASASESINADOS2018202420250829_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLICASASESINADOS2018202420250829_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLICASASESINADOS2018202420250829_1.addFeatures(features_POLICASASESINADOS2018202420250829_1);
var lyr_POLICASASESINADOS2018202420250829_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLICASASESINADOS2018202420250829_1, 
                style: style_POLICASASESINADOS2018202420250829_1,
                popuplayertitle: 'POLICÍAS ASESINADOS 2018-2024 - 2025-08-29',
                interactive: true,
    title: 'POLICÍAS ASESINADOS 2018-2024 - 2025-08-29<br />\
    <img src="styles/legend/POLICASASESINADOS2018202420250829_1_0.png" /> 0 - 15<br />\
    <img src="styles/legend/POLICASASESINADOS2018202420250829_1_1.png" /> 15 - 47<br />\
    <img src="styles/legend/POLICASASESINADOS2018202420250829_1_2.png" /> 47 - 90<br />\
    <img src="styles/legend/POLICASASESINADOS2018202420250829_1_3.png" /> 90 - 163<br />\
    <img src="styles/legend/POLICASASESINADOS2018202420250829_1_4.png" /> 163 - 434<br />' });
var format_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2 = new ol.format.GeoJSON();
var features_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2 = format_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.readFeatures(json_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.addFeatures(features_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2);
var lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2, 
                style: style_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2,
                popuplayertitle: 'VÍCTIMAS REPORTADAS POR DELITO DE HOMICIDIO - 2025 - 2025-09-16',
                interactive: true,
    title: 'VÍCTIMAS REPORTADAS POR DELITO DE HOMICIDIO - 2025 - 2025-09-16<br />\
    <img src="styles/legend/VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2_0.png" /> 0 - 72<br />\
    <img src="styles/legend/VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2_1.png" /> 72 - 163<br />\
    <img src="styles/legend/VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2_2.png" /> 163 - 556<br />\
    <img src="styles/legend/VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2_3.png" /> 556 - 758<br />\
    <img src="styles/legend/VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2_4.png" /> 758 - 1750<br />' });
var format_PolAse2018a2024csv_3 = new ol.format.GeoJSON();
var features_PolAse2018a2024csv_3 = format_PolAse2018a2024csv_3.readFeatures(json_PolAse2018a2024csv_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PolAse2018a2024csv_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PolAse2018a2024csv_3.addFeatures(features_PolAse2018a2024csv_3);
var lyr_PolAse2018a2024csv_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PolAse2018a2024csv_3, 
                style: style_PolAse2018a2024csv_3,
                popuplayertitle: 'PolAse2018a2024csv',
                interactive: true,
    title: 'PolAse2018a2024csv<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_0.png" /> Comunitario<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_1.png" /> Guardia<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_2.png" /> Guardia Nacional<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_3.png" /> Militar<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_4.png" /> ministerial<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_5.png" /> Ministerial<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_6.png" /> Penitenciario<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_7.png" /> Policía<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_8.png" /> Preventivo<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_9.png" /> Tránsito<br />\
    <img src="styles/legend/PolAse2018a2024csv_3_10.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_POLICASASESINADOS2018202420250829_1.setVisible(true);lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.setVisible(true);lyr_PolAse2018a2024csv_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_POLICASASESINADOS2018202420250829_1,lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2,lyr_PolAse2018a2024csv_3];
lyr_POLICASASESINADOS2018202420250829_1.set('fieldAliases', {'adm1_code': 'adm1_code', 'ID': 'ID', 'Entidad Federativa:': 'Entidad Federativa:', 'Policías asesinados': 'Policías asesinados', });
lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.set('fieldAliases', {'adm1_code': 'adm1_code', 'ID': 'ID', 'Entidad Federativa:': 'Entidad Federativa:', 'Homicidios Totales': 'Homicidios Totales', });
lyr_PolAse2018a2024csv_3.set('fieldAliases', {'ID': 'ID', 'Fecha': 'Fecha', 'Año': 'Año', 'Trim': 'Trim', 'Mes': 'Mes', 'Semana': 'Semana', 'Día': 'Día', 'Dia Nombre': 'Dia Nombre', 'Clave_Ent': 'Clave_Ent', 'Estado': 'Estado', 'Municipio': 'Municipio', 'Lon': 'Lon', 'Lat': 'Lat', 'Nombre': 'Nombre', 'Edad': 'Edad', 'Corporacion': 'Corporacion', 'Tipo': 'Tipo', 'Sexo': 'Sexo', 'Estatus': 'Estatus', 'Link': 'Link', });
lyr_POLICASASESINADOS2018202420250829_1.set('fieldImages', {'adm1_code': 'TextEdit', 'ID': 'Range', 'Entidad Federativa:': 'TextEdit', 'Policías asesinados': 'Range', });
lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.set('fieldImages', {'adm1_code': 'TextEdit', 'ID': 'Range', 'Entidad Federativa:': 'TextEdit', 'Homicidios Totales': 'Range', });
lyr_PolAse2018a2024csv_3.set('fieldImages', {'ID': 'Range', 'Fecha': 'TextEdit', 'Año': 'Range', 'Trim': 'TextEdit', 'Mes': 'Range', 'Semana': 'TextEdit', 'Día': 'Range', 'Dia Nombre': 'TextEdit', 'Clave_Ent': 'Range', 'Estado': 'TextEdit', 'Municipio': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Nombre': 'TextEdit', 'Edad': 'Range', 'Corporacion': 'TextEdit', 'Tipo': 'TextEdit', 'Sexo': 'TextEdit', 'Estatus': 'TextEdit', 'Link': 'TextEdit', });
lyr_POLICASASESINADOS2018202420250829_1.set('fieldLabels', {'adm1_code': 'hidden field', 'ID': 'header label - visible with data', 'Entidad Federativa:': 'header label - visible with data', 'Policías asesinados': 'header label - visible with data', });
lyr_VCTIMASREPORTADASPORDELITODEHOMICIDIO202520250916_2.set('fieldLabels', {'adm1_code': 'no label', 'ID': 'no label', 'Entidad Federativa:': 'no label', 'Homicidios Totales': 'no label', });
lyr_PolAse2018a2024csv_3.set('fieldLabels', {'ID': 'header label - visible with data', 'Fecha': 'header label - always visible', 'Año': 'hidden field', 'Trim': 'hidden field', 'Mes': 'hidden field', 'Semana': 'header label - visible with data', 'Día': 'hidden field', 'Dia Nombre': 'hidden field', 'Clave_Ent': 'hidden field', 'Estado': 'header label - visible with data', 'Municipio': 'header label - visible with data', 'Lon': 'hidden field', 'Lat': 'hidden field', 'Nombre': 'header label - visible with data', 'Edad': 'header label - visible with data', 'Corporacion': 'header label - visible with data', 'Tipo': 'header label - visible with data', 'Sexo': 'header label - always visible', 'Estatus': 'header label - visible with data', 'Link': 'header label - visible with data', });
lyr_PolAse2018a2024csv_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});