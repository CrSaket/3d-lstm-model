export function calculateGridLayout(neuronCount) {
    if (neuronCount <= 10) {
        // Single row layout
        return {
            type: 'row',
            positions: Array.from({ length: neuronCount }, (_, i) => ({
                x: (i - (neuronCount - 1) / 2) * 2,
                y: 0
            }))
        };
    } else {
        // Grid layout
        const cols = Math.ceil(Math.sqrt(neuronCount));
        const rows = Math.ceil(neuronCount / cols);
        const positions = [];
        
        for (let i = 0; i < neuronCount; i++) {
            const row = Math.floor(i / cols);
            const col = i % cols;
            
            const x = (col - (cols - 1) / 2) * 1.5;
            const y = (row - (rows - 1) / 2) * 1.5;
            
            positions.push({ x, y });
        }
        
        return { type: 'grid', positions };
    }
}

export function getLayerColor(layerIndex, totalLayers) {
    const hue = (layerIndex / Math.max(totalLayers - 1, 1)) * 0.7;
    return { h: hue, s: 0.8, l: 0.5 };
}

export function disposeObject(object) {
    if (object.geometry) {
        object.geometry.dispose();
    }
    if (object.material) {
        if (Array.isArray(object.material)) {
            object.material.forEach(m => m.dispose());
        } else {
            object.material.dispose();
        }
    }
}
