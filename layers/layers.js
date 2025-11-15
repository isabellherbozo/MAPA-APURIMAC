var wms_layers = [];

var format_dep_apurimac_0 = new ol.format.GeoJSON();
var features_dep_apurimac_0 = format_dep_apurimac_0.readFeatures(json_dep_apurimac_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dep_apurimac_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dep_apurimac_0.addFeatures(features_dep_apurimac_0);
var lyr_dep_apurimac_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dep_apurimac_0, 
                style: style_dep_apurimac_0,
                popuplayertitle: 'dep_apurimac',
                interactive: true,
                title: '<img src="styles/legend/dep_apurimac_0.png" /> dep_apurimac'
            });
var format_filtrado_apurimac_1 = new ol.format.GeoJSON();
var features_filtrado_apurimac_1 = format_filtrado_apurimac_1.readFeatures(json_filtrado_apurimac_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_filtrado_apurimac_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_filtrado_apurimac_1.addFeatures(features_filtrado_apurimac_1);
var lyr_filtrado_apurimac_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_filtrado_apurimac_1, 
                style: style_filtrado_apurimac_1,
                popuplayertitle: 'filtrado_apurimac',
                interactive: true,
    title: 'filtrado_apurimac<br />\
    <img src="styles/legend/filtrado_apurimac_1_0.png" /> ABANCAY<br />\
    <img src="styles/legend/filtrado_apurimac_1_1.png" /> ANDAHUAYLAS<br />\
    <img src="styles/legend/filtrado_apurimac_1_2.png" /> ANTABAMBA<br />\
    <img src="styles/legend/filtrado_apurimac_1_3.png" /> AYMARAES<br />\
    <img src="styles/legend/filtrado_apurimac_1_4.png" /> CHINCHEROS<br />\
    <img src="styles/legend/filtrado_apurimac_1_5.png" /> COTABAMBAS<br />\
    <img src="styles/legend/filtrado_apurimac_1_6.png" /> GRAU<br />\
    <img src="styles/legend/filtrado_apurimac_1_7.png" /> <br />' });
var format_apu_listado_iiee_2 = new ol.format.GeoJSON();
var features_apu_listado_iiee_2 = format_apu_listado_iiee_2.readFeatures(json_apu_listado_iiee_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_apu_listado_iiee_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_apu_listado_iiee_2.addFeatures(features_apu_listado_iiee_2);
var lyr_apu_listado_iiee_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_apu_listado_iiee_2, 
                style: style_apu_listado_iiee_2,
                popuplayertitle: 'apu_listado_iiee',
                interactive: true,
                title: '<img src="styles/legend/apu_listado_iiee_2.png" /> apu_listado_iiee'
            });
var format_rios_apurimac_3 = new ol.format.GeoJSON();
var features_rios_apurimac_3 = format_rios_apurimac_3.readFeatures(json_rios_apurimac_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_apurimac_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_apurimac_3.addFeatures(features_rios_apurimac_3);
var lyr_rios_apurimac_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_apurimac_3, 
                style: style_rios_apurimac_3,
                popuplayertitle: 'rios_apurimac',
                interactive: true,
                title: '<img src="styles/legend/rios_apurimac_3.png" /> rios_apurimac'
            });
var format_rutas_apurimac_4 = new ol.format.GeoJSON();
var features_rutas_apurimac_4 = format_rutas_apurimac_4.readFeatures(json_rutas_apurimac_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rutas_apurimac_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rutas_apurimac_4.addFeatures(features_rutas_apurimac_4);
var lyr_rutas_apurimac_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rutas_apurimac_4, 
                style: style_rutas_apurimac_4,
                popuplayertitle: 'rutas_apurimac',
                interactive: true,
                title: '<img src="styles/legend/rutas_apurimac_4.png" /> rutas_apurimac'
            });

lyr_dep_apurimac_0.setVisible(true);lyr_filtrado_apurimac_1.setVisible(true);lyr_apu_listado_iiee_2.setVisible(true);lyr_rios_apurimac_3.setVisible(true);lyr_rutas_apurimac_4.setVisible(true);
var layersList = [lyr_dep_apurimac_0,lyr_filtrado_apurimac_1,lyr_apu_listado_iiee_2,lyr_rios_apurimac_3,lyr_rutas_apurimac_4];
lyr_dep_apurimac_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_filtrado_apurimac_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_wiki': 'hiper_wiki', 'hiper_imagen': 'hiper_imagen', 'hiper_video': 'hiper_video', });
lyr_apu_listado_iiee_2.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_rios_apurimac_3.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_rutas_apurimac_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_dep_apurimac_0.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_filtrado_apurimac_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'hiper_wiki': 'TextEdit', 'hiper_imagen': 'TextEdit', 'hiper_video': 'TextEdit', });
lyr_apu_listado_iiee_2.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_rios_apurimac_3.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_rutas_apurimac_4.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_dep_apurimac_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_filtrado_apurimac_1.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', 'hiper_wiki': 'no label', 'hiper_imagen': 'no label', 'hiper_video': 'no label', });
lyr_apu_listado_iiee_2.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_rios_apurimac_3.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_rutas_apurimac_4.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_rutas_apurimac_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});