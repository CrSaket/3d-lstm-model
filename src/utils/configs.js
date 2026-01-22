export const DEFAULT_CONFIG = {
    layers: [
        {id: 0, neurons: 6, name: 'Input Layer'}, 
        {id: 1, neurons: 64, name: 'Hidden Layer'}, 
        {id: 2, neurons: 64, name: 'Hidden Layer'}, 
        {id: 3, neurons: 1, name: 'Output Layer'}
    ]
};

export const VISUALIZATION_SETTINGS = {
    neuronSpacing: 2,
    layerSpacing: 6,
    neuronSize: 0.4,
    connectionOpacity: 0.15,
    recurrentOpacity: 0.3,
    connectionColor: 0x4488ff,
    recurrentColor: 0xff4488,
    cellStateColor: 0xffff00,
    minNeurons: 1,
    maxNeurons: 64
};