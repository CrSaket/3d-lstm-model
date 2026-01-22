import * as THREE from 'three';
import { VISUALIZATION_SETTINGS } from '../utils/configs.js';

export function createNeuron(position, color) {
    const group = new THREE.Group();
    
    // Main neuron body
    const geometry = new THREE.SphereGeometry(
        VISUALIZATION_SETTINGS.neuronSize,
        32,
        32
    );
    
    const material = new THREE.MeshPhongMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.2,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    
    // Inner core (cell state)
    const coreGeometry = new THREE.SphereGeometry(
        VISUALIZATION_SETTINGS.neuronSize * 0.5,
        16,
        16
    );
    
    const coreMaterial = new THREE.MeshPhongMaterial({
        color: VISUALIZATION_SETTINGS.cellStateColor,
        emissive: VISUALIZATION_SETTINGS.cellStateColor,
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.6
    });
    
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);
    
    // Outer glow
    const glowGeometry = new THREE.SphereGeometry(
        VISUALIZATION_SETTINGS.neuronSize * 1.3,
        16,
        16
    );
    
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.1,
        side: THREE.BackSide
    });
    
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glow);
    
    group.position.set(position.x, position.y, position.z);
    
    return group;
}