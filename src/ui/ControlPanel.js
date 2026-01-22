import { VISUALIZATION_SETTINGS } from '../utils/configs.js';

export class ControlPanel {
    constructor(containerId, onConfigChange) {
        this.container = document.getElementById(containerId);
        this.onConfigChange = onConfigChange;
        this.config = null;
    }
    
    render(config) {
        this.config = config;
        
        this.container.innerHTML = `
            <div class="panel-header">LSTM Network Controls</div>
            
            <div id="layer-controls"></div>
            
            <button class="button" id="add-layer-btn">+ Add Layer</button>
            
            <div class="control-group">
                <div class="checkbox-container">
                    <input type="checkbox" id="show-connections" checked>
                    <label for="show-connections">Show Connections</label>
                </div>
            </div>
            
            <div class="legend">
                <div style="font-weight: bold; margin-bottom: 10px;">Legend</div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #4488ff;"></div>
                    <span>Feedforward Connections</span>
                </div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #ff4488;"></div>
                    <span>Recurrent Connections</span>
                </div>
                <div class="legend-item">
                    <div class="legend-color" style="background: #ffff00;"></div>
                    <span>Cell State (Memory)</span>
                </div>
            </div>
            
            <div class="info-text">
                🖱️ Drag to rotate • Scroll to zoom<br>
                💡 Each sphere is an LSTM unit with gates
            </div>
        `;
        
        this.renderLayers();
        this.attachEventListeners();
    }
    
    renderLayers() {
        const layerContainer = document.getElementById('layer-controls');
        layerContainer.innerHTML = '';
        
        this.config.layers.forEach((layer, index) => {
            const layerDiv = document.createElement('div');
            layerDiv.className = 'layer-control';
            layerDiv.innerHTML = `
                <div class="layer-header">
                    ${layer.name}
                    ${index > 0 ? '<button class="button danger" style="float: right; width: auto; padding: 5px 10px; margin: 0;" data-remove-layer="${index}">Remove</button>' : ''}
                </div>
                <label class="control-label">
                    Neurons: <span class="control-value">${layer.neurons}</span>
                </label>
                <input 
                    type="range" 
                    min="${VISUALIZATION_SETTINGS.minNeurons}" 
                    max="${VISUALIZATION_SETTINGS.maxNeurons}" 
                    value="${layer.neurons}"
                    data-layer-index="${index}"
                    class="neuron-slider"
                >
            `;
            layerContainer.appendChild(layerDiv);
        });
    }
    
    attachEventListeners() {
        // Neuron count sliders
        document.querySelectorAll('.neuron-slider').forEach(slider => {
            slider.addEventListener('input', (e) => {
                const layerIndex = parseInt(e.target.dataset.layerIndex);
                const neurons = parseInt(e.target.value);
                this.updateNeuronCount(layerIndex, neurons);
            });
        });
        
        // Add layer button
        document.getElementById('add-layer-btn').addEventListener('click', () => {
            this.addLayer();
        });
        
        // Remove layer buttons
        document.querySelectorAll('[data-remove-layer]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const layerIndex = parseInt(e.target.dataset.removeLayer);
                this.removeLayer(layerIndex);
            });
        });
        
        // Show connections checkbox
        document.getElementById('show-connections').addEventListener('change', (e) => {
            this.onConfigChange(this.config, e.target.checked);
        });
    }
    
    updateNeuronCount(layerIndex, neurons) {
        this.config.layers[layerIndex].neurons = neurons;
        
        // Update display
        const slider = document.querySelector(`[data-layer-index="${layerIndex}"]`);
        const label = slider.parentElement.querySelector('.control-value');
        label.textContent = neurons;
        
        // Notify change
        const showConnections = document.getElementById('show-connections').checked;
        this.onConfigChange(this.config, showConnections);
    }
    
    addLayer() {
        const newLayer = {
            id: this.config.layers.length,
            neurons: 8,
            name: `LSTM Layer ${this.config.layers.length}`
        };
        this.config.layers.push(newLayer);
        this.render(this.config);
        
        const showConnections = document.getElementById('show-connections').checked;
        this.onConfigChange(this.config, showConnections);
    }
    
    removeLayer(layerIndex) {
        if (this.config.layers.length <= 1) {
            alert('Cannot remove the last layer!');
            return;
        }
        
        this.config.layers.splice(layerIndex, 1);
        
        // Renumber layers
        this.config.layers.forEach((layer, idx) => {
            layer.id = idx;
            if (idx > 0 && idx < this.config.layers.length - 1) {
                layer.name = `LSTM Layer ${idx}`;
            }
        });
        
        this.render(this.config);
        
        const showConnections = document.getElementById('show-connections').checked;
        this.onConfigChange(this.config, showConnections);
    }
}