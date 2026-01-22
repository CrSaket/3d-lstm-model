import * as THREE from 'three';
import { createNeuron } from './Neuron.js';
import { createLayerConnections, createRecurrentConnections } from './Connections.js';
import { calculateGridLayout, getLayerColor, disposeObject } from '../utils/helpers.js';
import { VISUALIZATION_SETTINGS } from '../utils/configs.js';

export class NetworkBuilder {
    constructor(scene) {
        this.scene = scene;
        this.networkGroup = null;
        this.nodePositions = [];
    }
    
    build(config, showConnections = true) {
        // Clear existing network
        this.clear();
        
        // Create new network group
        this.networkGroup = new THREE.Group();
        this.nodePositions = [];
        
        const layers = config.layers;
        const totalLayers = layers.length;
        
        // Build each layer
        layers.forEach((layer, layerIndex) => {
            const layerGroup = new THREE.Group();
            const layout = calculateGridLayout(layer.neurons);
            const layerColor = getLayerColor(layerIndex, totalLayers);
            const color = new THREE.Color().setHSL(layerColor.h, layerColor.s, layerColor.l);
            
            // Calculate Z position (depth)
            const layerZ = (layerIndex - (totalLayers - 1) / 2) * VISUALIZATION_SETTINGS.layerSpacing;
            
            // Store positions for this layer
            const layerPositions = [];
            
            // Create neurons
            layout.positions.forEach(pos => {
                const position = {
                    x: pos.x,
                    y: pos.y,
                    z: layerZ
                };
                
                const neuron = createNeuron(position, color);
                layerGroup.add(neuron);
                layerPositions.push(position);
            });
            
            this.nodePositions.push(layerPositions);
            this.networkGroup.add(layerGroup);
        });
        
        // Create connections if enabled
        if (showConnections) {
            // Feedforward connections
            for (let i = 0; i < this.nodePositions.length - 1; i++) {
                const connections = createLayerConnections(
                    this.nodePositions[i],
                    this.nodePositions[i + 1]
                );
                connections.forEach(conn => this.networkGroup.add(conn));
            }
            
            // Recurrent connections within layers
            this.nodePositions.forEach(layerPos => {
                const recurrent = createRecurrentConnections(layerPos);
                recurrent.forEach(conn => this.networkGroup.add(conn));
            });
        }
        
        this.scene.add(this.networkGroup);
    }
    
    clear() {
        if (this.networkGroup) {
            this.networkGroup.traverse(child => {
                disposeObject(child);
            });
            this.scene.remove(this.networkGroup);
            this.networkGroup = null;
        }
        this.nodePositions = [];
    }
    
    getGroup() {
        return this.networkGroup;
    }
}