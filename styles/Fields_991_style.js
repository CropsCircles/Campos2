var size = 0;
var placement = 'point';

var style_Fields_991 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "19.5px \'Arial Black\', sans-serif";
    var labelFill = "#ffffff";
    var bufferColor = "#f0081a";
    var bufferWidth = 1.7999999999999998;
    var textAlign = 'center';
    var offsetX = 0.03;
    var offsetY = 0.03;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("contador") !== null && resolution > 0 && resolution < 126) {
        labelText = String(feature.get("contador"));
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,104,4,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 3.04}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];

    return style;
};
