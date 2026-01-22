import * as THREE from 'three';

export function setupLights(scene){
    const ambientLight = new THREE.AmbientLight("#ffffff", 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight("#ffffff", 0.4);
    mainLight.position.set(10, 10, 10);
    mainLight.castShado = true;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight("#4466ff", 0.3);
    fillLight.position.set(-10, -5, -10);
    scene.add(fillLight);

    return { ambientLight, mainLight, fillLight};
}