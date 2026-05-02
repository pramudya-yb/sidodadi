ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:23836").setExtent([169047.633005, 609691.471875, 175693.249357, 613979.913808]);
var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SidodadiBatasDesa_2 = new ol.format.GeoJSON();
var features_SidodadiBatasDesa_2 = format_SidodadiBatasDesa_2.readFeatures(json_SidodadiBatasDesa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_SidodadiBatasDesa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SidodadiBatasDesa_2.addFeatures(features_SidodadiBatasDesa_2);
var lyr_SidodadiBatasDesa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SidodadiBatasDesa_2, 
                style: style_SidodadiBatasDesa_2,
                popuplayertitle: 'Sidodadi Batas Desa',
                interactive: false,
                title: '<img src="styles/legend/SidodadiBatasDesa_2.png" /> Sidodadi Batas Desa'
            });
var format_SidodadiBidang_3 = new ol.format.GeoJSON();
var features_SidodadiBidang_3 = format_SidodadiBidang_3.readFeatures(json_SidodadiBidang_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_SidodadiBidang_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SidodadiBidang_3.addFeatures(features_SidodadiBidang_3);
var lyr_SidodadiBidang_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SidodadiBidang_3, 
                style: style_SidodadiBidang_3,
                popuplayertitle: 'Sidodadi Bidang',
                interactive: true,
                title: '<img src="styles/legend/SidodadiBidang_3.png" /> Sidodadi Bidang'
            });

lyr_ESRISatellite_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_SidodadiBatasDesa_2.setVisible(true);lyr_SidodadiBidang_3.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_GoogleHybrid_1,lyr_SidodadiBatasDesa_2,lyr_SidodadiBidang_3];
lyr_SidodadiBatasDesa_2.set('fieldAliases', {'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_SidodadiBidang_3.set('fieldAliases', {'ID': 'ID', 'KODEWILAYA': 'KODEWILAYA', 'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'TIPEPRODUK': 'TIPEPRODUK', 'TAHUN': 'TAHUN', 'NIB': 'NIB', 'LUASTERTUL': 'LUASTERTUL', 'LUASPETA': 'LUASPETA', 'SUMBERGEOM': 'SUMBERGEOM', 'ALATUKUR': 'ALATUKUR', 'PENGGUNAAN': 'PENGGUNAAN', 'METODUKUR': 'METODUKUR', 'Nomor_Hak': 'Nomor_Hak', 'Surat_Ukur': 'Surat_Ukur', 'NIB_1': 'NIB_1', 'Luas': 'Luas', 'Produk': 'Produk', 'Luas_Peta': 'Luas_Peta', 'Validator_': 'Validator_', 'Validator1': 'Validator1', 'Blokir_Int': 'Blokir_Int', 'KW': 'KW', 'Pemilik_Pe': 'Pemilik_Pe', 'Pemilik_Ak': 'Pemilik_Ak', 'Tipe_Hak': 'Tipe_Hak', });
lyr_SidodadiBatasDesa_2.set('fieldImages', {'FID_': 'TextEdit', 'Entity': 'TextEdit', 'Layer': 'TextEdit', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', });
lyr_SidodadiBidang_3.set('fieldImages', {'ID': 'TextEdit', 'KODEWILAYA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'TIPEPRODUK': 'TextEdit', 'TAHUN': 'TextEdit', 'NIB': 'TextEdit', 'LUASTERTUL': 'TextEdit', 'LUASPETA': 'TextEdit', 'SUMBERGEOM': 'TextEdit', 'ALATUKUR': 'TextEdit', 'PENGGUNAAN': 'TextEdit', 'METODUKUR': 'TextEdit', 'Nomor_Hak': 'TextEdit', 'Surat_Ukur': 'TextEdit', 'NIB_1': 'TextEdit', 'Luas': 'TextEdit', 'Produk': 'TextEdit', 'Luas_Peta': 'TextEdit', 'Validator_': 'TextEdit', 'Validator1': 'TextEdit', 'Blokir_Int': 'TextEdit', 'KW': 'TextEdit', 'Pemilik_Pe': 'TextEdit', 'Pemilik_Ak': 'TextEdit', 'Tipe_Hak': 'TextEdit', });
lyr_SidodadiBatasDesa_2.set('fieldLabels', {'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', });
lyr_SidodadiBidang_3.set('fieldLabels', {'ID': 'hidden field', 'KODEWILAYA': 'hidden field', 'KECAMATAN': 'inline label - visible with data', 'KELURAHAN': 'inline label - visible with data', 'TIPEHAK': 'inline label - visible with data', 'TIPEPRODUK': 'inline label - visible with data', 'TAHUN': 'hidden field', 'NIB': 'inline label - visible with data', 'LUASTERTUL': 'hidden field', 'LUASPETA': 'hidden field', 'SUMBERGEOM': 'hidden field', 'ALATUKUR': 'hidden field', 'PENGGUNAAN': 'hidden field', 'METODUKUR': 'hidden field', 'Nomor_Hak': 'inline label - visible with data', 'Surat_Ukur': 'inline label - visible with data', 'NIB_1': 'hidden field', 'Luas': 'inline label - visible with data', 'Produk': 'inline label - visible with data', 'Luas_Peta': 'hidden field', 'Validator_': 'hidden field', 'Validator1': 'hidden field', 'Blokir_Int': 'hidden field', 'KW': 'hidden field', 'Pemilik_Pe': 'inline label - visible with data', 'Pemilik_Ak': 'inline label - visible with data', 'Tipe_Hak': 'hidden field', });
lyr_SidodadiBidang_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});