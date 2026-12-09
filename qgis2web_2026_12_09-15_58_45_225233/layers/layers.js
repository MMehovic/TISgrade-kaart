var wms_layers = [];


    var projection_pastel_0 = ol.proj.get('EPSG:3857');
    var projectionExtent_pastel_0 = projection_pastel_0.getExtent();
    var size_pastel_0 = ol.extent.getWidth(projectionExtent_pastel_0) / 256;
    var resolutions_pastel_0 = new Array(14);
    var matrixIds_pastel_0 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_pastel_0[z] = size_pastel_0 / Math.pow(2, z);
        matrixIds_pastel_0[z] = z;
    }
    var lyr_pastel_0 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://service.pdok.nl/brt/achtergrondkaart/wmts/v2_0?request=GetCapabilities&service=WMTS",
                                attributions: ' ',
                                "layer": "pastel",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/png',
              projection: projection_pastel_0,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_pastel_0),
                resolutions: resolutions_pastel_0,
                matrixIds: matrixIds_pastel_0
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'pastel',
                            opacity: 1.0,
                            
                            
                          });
var format_TISgrade_nwb_7122026_1 = new ol.format.GeoJSON();
var features_TISgrade_nwb_7122026_1 = format_TISgrade_nwb_7122026_1.readFeatures(json_TISgrade_nwb_7122026_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TISgrade_nwb_7122026_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TISgrade_nwb_7122026_1.addFeatures(features_TISgrade_nwb_7122026_1);
var lyr_TISgrade_nwb_7122026_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TISgrade_nwb_7122026_1, 
                style: style_TISgrade_nwb_7122026_1,
                popuplayertitle: 'TISgrade_nwb_7122026',
                interactive: true,
    title: 'TISgrade_nwb_7122026<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_0.png" /> 0<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_1.png" /> 1<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_2.png" /> 2<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_3.png" /> 3<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_4.png" /> 4<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_5.png" /> 5<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_6.png" /> 6<br />\
    <img src="styles/legend/TISgrade_nwb_7122026_1_7.png" /> 7<br />' });

lyr_pastel_0.setVisible(true);lyr_TISgrade_nwb_7122026_1.setVisible(true);
var layersList = [lyr_pastel_0,lyr_TISgrade_nwb_7122026_1];
lyr_TISgrade_nwb_7122026_1.set('fieldAliases', {'id': 'id', 'sde_id': 'sde_id', 'wvk_id': 'wvk_id', 'wvk_begdat': 'wvk_begdat', 'jte_id_beg': 'jte_id_beg', 'jte_id_end': 'jte_id_end', 'wegbehsrt': 'wegbehsrt', 'wegnummer': 'wegnummer', 'wegdeelltr': 'wegdeelltr', 'hecto_lttr': 'hecto_lttr', 'bst_code': 'bst_code', 'rpe_code': 'rpe_code', 'admrichtng': 'admrichtng', 'rijrichtng': 'rijrichtng', 'stt_naam': 'stt_naam', 'stt_bron': 'stt_bron', 'wpsnaam': 'wpsnaam', 'gme_id': 'gme_id', 'gme_naam': 'gme_naam', 'hnrstrlnks': 'hnrstrlnks', 'hnrstrrhts': 'hnrstrrhts', 'e_hnr_lnks': 'e_hnr_lnks', 'e_hnr_rhts': 'e_hnr_rhts', 'l_hnr_lnks': 'l_hnr_lnks', 'l_hnr_rhts': 'l_hnr_rhts', 'begafstand': 'begafstand', 'endafstand': 'endafstand', 'beginkm': 'beginkm', 'eindkm': 'eindkm', 'pos_tv_wol': 'pos_tv_wol', 'wegbehcode': 'wegbehcode', 'wegbehnaam': 'wegbehnaam', 'distrcode': 'distrcode', 'distrnaam': 'distrnaam', 'dienstcode': 'dienstcode', 'dienstnaam': 'dienstnaam', 'wegtype': 'wegtype', 'wgtype_oms': 'wgtype_oms', 'routeltr': 'routeltr', 'routenr': 'routenr', 'routeltr2': 'routeltr2', 'routenr2': 'routenr2', 'routeltr3': 'routeltr3', 'routenr3': 'routenr3', 'routeltr4': 'routeltr4', 'routenr4': 'routenr4', 'wegnr_aw': 'wegnr_aw', 'wegnr_hmp': 'wegnr_hmp', 'geobron_id': 'geobron_id', 'geobron_nm': 'geobron_nm', 'bronjaar': 'bronjaar', 'openlr': 'openlr', 'bag_orl': 'bag_orl', 'frc': 'frc', 'fow': 'fow', 'alt_naam': 'alt_naam', 'alt_nr': 'alt_nr', 'rel_hoogte': 'rel_hoogte', 'categorie': 'categorie', 'annika': 'annika', });
lyr_TISgrade_nwb_7122026_1.set('fieldImages', {'id': 'TextEdit', 'sde_id': 'TextEdit', 'wvk_id': 'TextEdit', 'wvk_begdat': 'TextEdit', 'jte_id_beg': 'TextEdit', 'jte_id_end': 'TextEdit', 'wegbehsrt': 'TextEdit', 'wegnummer': 'TextEdit', 'wegdeelltr': 'TextEdit', 'hecto_lttr': 'TextEdit', 'bst_code': 'TextEdit', 'rpe_code': 'TextEdit', 'admrichtng': 'TextEdit', 'rijrichtng': 'TextEdit', 'stt_naam': 'TextEdit', 'stt_bron': 'TextEdit', 'wpsnaam': 'TextEdit', 'gme_id': 'TextEdit', 'gme_naam': 'TextEdit', 'hnrstrlnks': 'TextEdit', 'hnrstrrhts': 'TextEdit', 'e_hnr_lnks': 'TextEdit', 'e_hnr_rhts': 'TextEdit', 'l_hnr_lnks': 'TextEdit', 'l_hnr_rhts': 'TextEdit', 'begafstand': 'TextEdit', 'endafstand': 'TextEdit', 'beginkm': 'TextEdit', 'eindkm': 'TextEdit', 'pos_tv_wol': 'TextEdit', 'wegbehcode': 'TextEdit', 'wegbehnaam': 'TextEdit', 'distrcode': 'TextEdit', 'distrnaam': 'TextEdit', 'dienstcode': 'TextEdit', 'dienstnaam': 'TextEdit', 'wegtype': 'TextEdit', 'wgtype_oms': 'TextEdit', 'routeltr': 'TextEdit', 'routenr': 'TextEdit', 'routeltr2': 'TextEdit', 'routenr2': 'TextEdit', 'routeltr3': 'TextEdit', 'routenr3': 'TextEdit', 'routeltr4': 'TextEdit', 'routenr4': 'TextEdit', 'wegnr_aw': 'TextEdit', 'wegnr_hmp': 'TextEdit', 'geobron_id': 'TextEdit', 'geobron_nm': 'TextEdit', 'bronjaar': 'TextEdit', 'openlr': 'TextEdit', 'bag_orl': 'TextEdit', 'frc': 'TextEdit', 'fow': 'TextEdit', 'alt_naam': 'TextEdit', 'alt_nr': 'TextEdit', 'rel_hoogte': 'TextEdit', 'categorie': 'TextEdit', 'annika': 'TextEdit', });
lyr_TISgrade_nwb_7122026_1.set('fieldLabels', {'id': 'hidden field', 'sde_id': 'hidden field', 'wvk_id': 'hidden field', 'wvk_begdat': 'hidden field', 'jte_id_beg': 'hidden field', 'jte_id_end': 'hidden field', 'wegbehsrt': 'hidden field', 'wegnummer': 'hidden field', 'wegdeelltr': 'hidden field', 'hecto_lttr': 'hidden field', 'bst_code': 'hidden field', 'rpe_code': 'hidden field', 'admrichtng': 'hidden field', 'rijrichtng': 'hidden field', 'stt_naam': 'hidden field', 'stt_bron': 'hidden field', 'wpsnaam': 'hidden field', 'gme_id': 'hidden field', 'gme_naam': 'hidden field', 'hnrstrlnks': 'hidden field', 'hnrstrrhts': 'hidden field', 'e_hnr_lnks': 'hidden field', 'e_hnr_rhts': 'hidden field', 'l_hnr_lnks': 'hidden field', 'l_hnr_rhts': 'hidden field', 'begafstand': 'hidden field', 'endafstand': 'hidden field', 'beginkm': 'hidden field', 'eindkm': 'hidden field', 'pos_tv_wol': 'hidden field', 'wegbehcode': 'hidden field', 'wegbehnaam': 'hidden field', 'distrcode': 'hidden field', 'distrnaam': 'hidden field', 'dienstcode': 'hidden field', 'dienstnaam': 'hidden field', 'wegtype': 'hidden field', 'wgtype_oms': 'hidden field', 'routeltr': 'hidden field', 'routenr': 'hidden field', 'routeltr2': 'hidden field', 'routenr2': 'hidden field', 'routeltr3': 'hidden field', 'routenr3': 'hidden field', 'routeltr4': 'hidden field', 'routenr4': 'hidden field', 'wegnr_aw': 'hidden field', 'wegnr_hmp': 'hidden field', 'geobron_id': 'hidden field', 'geobron_nm': 'hidden field', 'bronjaar': 'hidden field', 'openlr': 'hidden field', 'bag_orl': 'hidden field', 'frc': 'hidden field', 'fow': 'hidden field', 'alt_naam': 'hidden field', 'alt_nr': 'hidden field', 'rel_hoogte': 'hidden field', 'categorie': 'inline label - visible with data', 'annika': 'hidden field', });
lyr_TISgrade_nwb_7122026_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});