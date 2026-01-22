import * as THREE from 'three';
import { VISUALIZATION_SETTINGS } from '../utils/configs.js';

export function createConnection(start, end, color, opacity) {
    const points = [
        new THREE.Vector3(start.x, start.y, start.z),
        new THREE.Vector3(end.x, end.y, end.z)
    ];
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: opacity
    });
    
    return new THREE.Line(geometry, material);
}

export function createLayerConnections(layer1Positions, layer2Positions) {
    const connections = [];
    
    for (let i = 0; i < layer1Positions.length; i++) {
        for (let j = 0; j < layer2Positions.length; j++) {
            const connection = createConnection(
                layer1Positions[i],
                layer2Positions[j],
                VISUALIZATION_SETTINGS.connectionColor,
                VISUALIZATION_SETTINGS.connectionOpacity
            );
            connections.push(connection);
        }
    }
    
    return connections;
}

export function createRecurrentConnections(layerPositions) {
    const connections = [];
    const maxRecurrent = Math.min(layerPositions.length - 1, 5);
    
    for (let i = 0; i < maxRecurrent; i++) {
        const connection = createConnection(
            layerPositions[i],
            layerPositions[i + 1],
            VISUALIZATION_SETTINGS.recurrentColor,
            VISUALIZATION_SETTINGS.recurrentOpacity
        );
        connections.push(connection);
    }
    
    return connections;
}