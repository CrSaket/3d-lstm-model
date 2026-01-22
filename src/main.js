import './styles.css';
import { createScene, createCamera, createRenderer } from './scene/SceneSetup.js';
import { setupLights } from './scene/Lights.js';
import { setupControls } from './scene/Controls.js';
import { NetworkBuilder } from './network/NetworkBuilder.js';
import { ControlPanel } from './ui/ControlPanel.js';
import { DEFAULT_CONFIG } from './utils/configs.js';

// Initialize scene
const canvas = document.querySelector('#app');
const scene = createScene();
const camera = createCamera(window.innerWidth, window.innerHeight);
const renderer = createRenderer(canvas);

// Setup lighting
setupLights(scene);

// Setup controls
const rotation = setupControls(camera, renderer);

// Create network builder
const networkBuilder = new NetworkBuilder(scene);

// Initial build
let currentConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
networkBuilder.build(currentConfig, true);

// Setup control panel
const controlPanel = new ControlPanel('control-panel', (newConfig, showConnections) => {
    currentConfig = newConfig;
    networkBuilder.build(currentConfig, showConnections);
});
controlPanel.render(currentConfig);

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const networkGroup = networkBuilder.getGroup();
    if (networkGroup) {
        networkGroup.rotation.y = rotation.y;
        networkGroup.rotation.x = rotation.x;
    }
    
    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});