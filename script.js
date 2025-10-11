class NuroApp {
    constructor() {
        this.config = null;
        this.characteristics = {};
        this.profiles = {};
        this.selectedProfile = null;
        this.selectedProfiles = new Set();
        
        console.log('[NURO-001] App initializing...');
        this.init();
    }

    async init() {
        try {
            console.log('[NURO-002] Loading configuration...');
            await this.loadConfig();
            
            console.log('[NURO-003] Loading characteristics...');
            await this.loadCharacteristics();
            
            console.log('[NURO-004] Loading profiles from storage...');
            this.loadProfiles();
            
            console.log('[NURO-005] Setting up event listeners...');
            this.setupEventListeners();
            
            console.log('[NURO-006] Rendering UI components...');
            this.renderRatingsForm();
            this.renderProfilesList();
            this.renderTeamSelection();
            
            console.log('[NURO-007] App initialization complete');
        } catch (error) {
            console.error('[NURO-ERROR-001] App initialization failed:', error);
        }
    }

    async loadConfig() {
        try {
            const response = await fetch('./config.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            this.config = await response.json();
            console.log('[NURO-008] Config loaded successfully');
        } catch (error) {
            console.error('[NURO-ERROR-002] Failed to load config:', error);
            throw error;
        }
    }

    async loadCharacteristics() {
        try {
            const response = await fetch('./characteristics.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            this.characteristics = await response.json();
            console.log('[NURO-009] Characteristics loaded:', Object.keys(this.characteristics).length, 'items');
        } catch (error) {
            console.error('[NURO-ERROR-003] Failed to load characteristics:', error);
            throw error;
        }
    }

    loadProfiles() {
        try {
            const stored = localStorage.getItem('nuro-profiles');
            if (stored) {
                this.profiles = JSON.parse(stored);
                console.log('[NURO-010] Profiles loaded from storage:', Object.keys(this.profiles).length, 'profiles');
            } else {
                console.log('[NURO-011] No profiles found in storage');
            }
        } catch (error) {
            console.error('[NURO-ERROR-004] Failed to load profiles from storage:', error);
        }
    }

    saveProfiles() {
        localStorage.setItem('nuro-profiles', JSON.stringify(this.profiles));
    }

    setupEventListeners() {
        try {
            const elements = [
                'createProfile', 'saveRatings', 'exportData', 
                'importButton', 'showTeamChart'
            ];
            
            elements.forEach(id => {
                const element = document.getElementById(id);
                if (!element) {
                    console.error(`[NURO-ERROR-005] Element not found: ${id}`);
                    return;
                }
            });

            document.getElementById('createProfile')?.addEventListener('click', () => this.createProfile());
            document.getElementById('saveRatings')?.addEventListener('click', () => this.saveRatings());
            document.getElementById('exportData')?.addEventListener('click', () => this.exportData());
            document.getElementById('importButton')?.addEventListener('click', () => this.importData());
            document.getElementById('showTeamChart')?.addEventListener('click', () => this.showTeamChart());
            
            // Close tooltips when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.tooltip-container') && !e.target.classList.contains('tooltip-toggle')) {
                    document.querySelectorAll('.tooltip-expanded.show').forEach(tooltip => {
                        tooltip.classList.remove('show');
                    });
                }
            });
            
            console.log('[NURO-012] Event listeners setup complete');
        } catch (error) {
            console.error('[NURO-ERROR-006] Failed to setup event listeners:', error);
        }
    }

    createProfile() {
        const nameInput = document.getElementById('profileName');
        const name = nameInput.value.trim();
        
        if (!name) return;
        
        this.profiles[name] = {
            name: name,
            ratings: {},
            created: new Date().toISOString()
        };
        
        nameInput.value = '';
        this.saveProfiles();
        this.renderProfilesList();
        this.selectProfile(name);
    }

    selectProfile(name) {
        this.selectedProfile = name;
        this.renderRatingsForm();
        this.renderProfilesList();
        this.renderChart();
    }

    saveRatings() {
        if (!this.selectedProfile) return;
        
        const ratings = {};
        Object.keys(this.characteristics).forEach(charName => {
            const input = document.getElementById(`rating-${charName.replace(/\s+/g, '-')}`);
            if (input) {
                ratings[charName] = parseInt(input.value) || 1;
            }
        });
        
        this.profiles[this.selectedProfile].ratings = ratings;
        this.saveProfiles();
        this.renderChart();
    }

    updateRatingInRealTime(characteristicName, value) {
        if (!this.selectedProfile) return;
        
        // Ensure we have a ratings object
        if (!this.profiles[this.selectedProfile].ratings) {
            this.profiles[this.selectedProfile].ratings = {};
        }
        
        // Update the rating value
        this.profiles[this.selectedProfile].ratings[characteristicName] = parseInt(value) || 1;
        
        // Save to localStorage
        this.saveProfiles();
        
        // Update the chart immediately
        this.renderChart();
    }

    renderRatingsForm() {
        const form = document.getElementById('ratingsForm');
        const characteristics = Object.values(this.characteristics);
        
        if (!this.selectedProfile) {
            form.innerHTML = '<p>Select a profile to rate characteristics</p>';
            return;
        }
        
        const profile = this.profiles[this.selectedProfile];
        
        form.innerHTML = characteristics.map(char => {
            const value = profile.ratings[char.name] || 3;
            const id = `rating-${char.name.replace(/\s+/g, '-')}`;
            const tooltipId = `tooltip-${char.name.replace(/\s+/g, '-')}`;
            
            // Get first sentence or first 60 characters for preview
            const preview = char.tooltip.split('.')[0] + (char.tooltip.split('.').length > 1 ? '...' : '');
            const shortPreview = preview.length > 60 ? preview.substring(0, 60) + '...' : preview;
            
            return `
                <div class="rating-item">
                    <label class="rating-label" for="${id}">
                        ${char.name}
                        <span class="tooltip-container">
                            <span class="tooltip-preview">${shortPreview}</span>
                            <button type="button" class="tooltip-toggle" onclick="app.toggleTooltip('${tooltipId}')">read more</button>
                            <div class="tooltip-expanded" id="${tooltipId}">
                                <button type="button" class="tooltip-close" onclick="app.closeTooltip('${tooltipId}')">&times;</button>
                                ${char.tooltip}
                            </div>
                        </span>
                    </label>
                    <input type="number" 
                           id="${id}" 
                           class="rating-input"
                           min="${this.config.scale.min}" 
                           max="${this.config.scale.max}" 
                           value="${value}"
                           oninput="app.updateRatingInRealTime('${char.name}', this.value)"
                           onchange="app.updateRatingInRealTime('${char.name}', this.value)">
                </div>
            `;
        }).join('');
    }

    renderProfilesList() {
        const list = document.getElementById('profilesList');
        const profileNames = Object.keys(this.profiles);
        
        if (profileNames.length === 0) {
            list.innerHTML = '<p>No profiles created yet</p>';
            return;
        }
        
        list.innerHTML = profileNames.map(name => `
            <div class="profile-item ${name === this.selectedProfile ? 'selected' : ''}" onclick="app.selectProfile('${name}')">
                <span class="profile-name">${name}</span>
                <div class="profile-actions" onclick="event.stopPropagation()">
                    <button class="delete-btn" onclick="app.deleteProfile('${name}')" title="Delete profile">×</button>
                </div>
            </div>
        `).join('');
    }

    renderTeamSelection() {
        const container = document.getElementById('teamSelection');
        const profileNames = Object.keys(this.profiles);
        
        if (profileNames.length === 0) {
            container.innerHTML = '<p>No profiles available for team analysis</p>';
            return;
        }
        
        container.innerHTML = profileNames.map(name => `
            <label>
                <input type="checkbox" value="${name}" onchange="app.toggleTeamProfile('${name}')">
                ${name}
            </label>
        `).join('');
    }

    toggleTeamProfile(name) {
        if (this.selectedProfiles.has(name)) {
            this.selectedProfiles.delete(name);
        } else {
            this.selectedProfiles.add(name);
        }
    }

    deleteProfile(name) {
        if (confirm(`Delete profile "${name}"?`)) {
            delete this.profiles[name];
            if (this.selectedProfile === name) {
                this.selectedProfile = null;
            }
            this.selectedProfiles.delete(name);
            this.saveProfiles();
            this.renderProfilesList();
            this.renderRatingsForm();
            this.renderTeamSelection();
            this.renderChart();
        }
    }

    exportData() {
        const profileNames = Object.keys(this.profiles);
        if (profileNames.length === 0) {
            alert('No profiles to export');
            return;
        }
        
        const characteristics = Object.keys(this.characteristics);
        const header = ['Name', ...characteristics].join(',');
        
        const rows = profileNames.map(name => {
            const profile = this.profiles[name];
            const ratings = characteristics.map(char => profile.ratings[char] || '');
            return [name, ...ratings].join(',');
        });
        
        const csv = [header, ...rows].join('\n');
        
        // Display CSV in the import field
        const importField = document.getElementById('importData');
        importField.value = csv;
        
        // Also copy to clipboard for convenience
        navigator.clipboard.writeText(csv).then(() => {
            alert('Data exported to CSV field below and copied to clipboard!');
        }).catch(() => {
            alert('Data exported to CSV field below!');
        });
    }

    importData() {
        const data = document.getElementById('importData').value.trim();
        if (!data) return;
        
        try {
            const lines = data.split('\n');
            const header = lines[0].split(',');
            const nameIndex = header.indexOf('Name');
            
            if (nameIndex === -1) {
                alert('CSV must have a "Name" column');
                return;
            }
            
            for (let i = 1; i < lines.length; i++) {
                const values = lines[i].split(',');
                const name = values[nameIndex].trim();
                
                if (!name) continue;
                
                const ratings = {};
                header.forEach((charName, index) => {
                    if (index !== nameIndex && this.characteristics[charName]) {
                        ratings[charName] = parseInt(values[index]) || 1;
                    }
                });
                
                this.profiles[name] = {
                    name: name,
                    ratings: ratings,
                    created: new Date().toISOString()
                };
            }
            
            this.saveProfiles();
            this.renderProfilesList();
            this.renderTeamSelection();
            document.getElementById('importData').value = '';
            alert('Data imported successfully!');
        } catch (error) {
            alert('Error importing data: ' + error.message);
        }
    }

    renderChart() {
        const chart = document.getElementById('spiderChart');
        
        if (!this.selectedProfile || !this.profiles[this.selectedProfile] || !this.config) {
            chart.innerHTML = '<p>Select a profile to view chart</p>';
            return;
        }
        
        const profile = this.profiles[this.selectedProfile];
        const characteristics = Object.keys(this.characteristics);
        const ratings = profile.ratings;
        
        // Check if profile has any ratings
        if (Object.keys(ratings).length === 0) {
            chart.innerHTML = '<p>No ratings saved for this profile. Add some ratings first.</p>';
            return;
        }
        
        this.createSpiderChart(chart, characteristics, ratings, profile.name);
    }
    
    createSpiderChart(container, characteristics, ratings, profileName) {
        const size = 300;
        const center = size / 2;
        const maxRadius = center - 50;
        const maxValue = this.config.scale.max;
        
        // Create SVG
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', size);
        svg.setAttribute('height', size);
        svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
        
        // Create background circles (grid)
        for (let i = 1; i <= maxValue; i++) {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', center);
            circle.setAttribute('cy', center);
            circle.setAttribute('r', (maxRadius * i) / maxValue);
            circle.setAttribute('fill', 'none');
            circle.setAttribute('stroke', '#e0e0e0');
            circle.setAttribute('stroke-width', '1');
            svg.appendChild(circle);
        }
        
        // Create axis lines and labels
        const angleStep = (2 * Math.PI) / characteristics.length;
        const points = [];
        
        characteristics.forEach((char, index) => {
            const angle = index * angleStep - Math.PI / 2; // Start from top
            const x1 = center;
            const y1 = center;
            const x2 = center + Math.cos(angle) * maxRadius;
            const y2 = center + Math.sin(angle) * maxRadius;
            
            // Axis line
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            line.setAttribute('stroke', '#ccc');
            line.setAttribute('stroke-width', '1');
            svg.appendChild(line);
            
            // Label
            const labelX = center + Math.cos(angle) * (maxRadius + 20);
            const labelY = center + Math.sin(angle) * (maxRadius + 20);
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', labelX);
            text.setAttribute('y', labelY);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('dominant-baseline', 'middle');
            text.setAttribute('font-size', '10');
            text.setAttribute('font-family', 'Arial, sans-serif');
            text.textContent = char;
            svg.appendChild(text);
            
            // Calculate point for this characteristic
            const value = ratings[char] || 0;
            const radius = (maxRadius * value) / maxValue;
            const pointX = center + Math.cos(angle) * radius;
            const pointY = center + Math.sin(angle) * radius;
            points.push({ x: pointX, y: pointY, value });
        });
        
        // Create the filled polygon
        if (points.length > 0) {
            const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');
            polygon.setAttribute('points', pointsStr);
            polygon.setAttribute('fill', 'rgba(54, 162, 235, 0.3)');
            polygon.setAttribute('stroke', 'rgba(54, 162, 235, 1)');
            polygon.setAttribute('stroke-width', '2');
            svg.appendChild(polygon);
            
            // Add dots at each point
            points.forEach(point => {
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', point.x);
                circle.setAttribute('cy', point.y);
                circle.setAttribute('r', '4');
                circle.setAttribute('fill', 'rgba(54, 162, 235, 1)');
                svg.appendChild(circle);
            });
        }
        
        // Clear container and add SVG
        container.innerHTML = '';
        container.appendChild(svg);
        
        // Add title
        const title = document.createElement('h3');
        title.textContent = `${profileName} - Neurodiversity Profile`;
        title.style.textAlign = 'center';
        title.style.marginTop = '10px';
        container.appendChild(title);
    }

    showTeamChart() {
        if (this.selectedProfiles.size === 0) {
            alert('Select profiles for team analysis');
            return;
        }
        
        const chart = document.getElementById('spiderChart');
        const characteristics = Object.keys(this.characteristics);
        const selectedProfilesArray = Array.from(this.selectedProfiles);
        
        this.createTeamSpiderChart(chart, characteristics, selectedProfilesArray);
    }

    toggleTooltip(tooltipId) {
        // Close all other tooltips first
        document.querySelectorAll('.tooltip-expanded.show').forEach(tooltip => {
            if (tooltip.id !== tooltipId) {
                tooltip.classList.remove('show');
            }
        });
        
        // Toggle the clicked tooltip
        const tooltip = document.getElementById(tooltipId);
        if (tooltip) {
            tooltip.classList.toggle('show');
        }
    }

    closeTooltip(tooltipId) {
        const tooltip = document.getElementById(tooltipId);
        if (tooltip) {
            tooltip.classList.remove('show');
        }
    }
    
    createTeamSpiderChart(container, characteristics, profileNames) {
        const size = 300;
        const center = size / 2;
        const maxRadius = center - 50;
        const maxValue = this.config.scale.max;
        const colors = [
            'rgba(255, 99, 132, 0.6)',   // Red
            'rgba(54, 162, 235, 0.6)',   // Blue  
            'rgba(255, 205, 86, 0.6)',   // Yellow
            'rgba(75, 192, 192, 0.6)',   // Green
            'rgba(153, 102, 255, 0.6)',  // Purple
            'rgba(255, 159, 64, 0.6)'    // Orange
        ];
        
        // Create SVG
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', size);
        svg.setAttribute('height', size);
        svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
        
        // Create background circles (grid)
        for (let i = 1; i <= maxValue; i++) {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', center);
            circle.setAttribute('cy', center);
            circle.setAttribute('r', (maxRadius * i) / maxValue);
            circle.setAttribute('fill', 'none');
            circle.setAttribute('stroke', '#e0e0e0');
            circle.setAttribute('stroke-width', '1');
            svg.appendChild(circle);
        }
        
        // Create axis lines and labels
        const angleStep = (2 * Math.PI) / characteristics.length;
        
        characteristics.forEach((char, index) => {
            const angle = index * angleStep - Math.PI / 2; // Start from top
            const x1 = center;
            const y1 = center;
            const x2 = center + Math.cos(angle) * maxRadius;
            const y2 = center + Math.sin(angle) * maxRadius;
            
            // Axis line
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x1);
            line.setAttribute('y1', y1);
            line.setAttribute('x2', x2);
            line.setAttribute('y2', y2);
            line.setAttribute('stroke', '#ccc');
            line.setAttribute('stroke-width', '1');
            svg.appendChild(line);
            
            // Label
            const labelX = center + Math.cos(angle) * (maxRadius + 20);
            const labelY = center + Math.sin(angle) * (maxRadius + 20);
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', labelX);
            text.setAttribute('y', labelY);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('dominant-baseline', 'middle');
            text.setAttribute('font-size', '10');
            text.setAttribute('font-family', 'Arial, sans-serif');
            text.textContent = char;
            svg.appendChild(text);
        });
        
        // Draw each profile
        profileNames.forEach((profileName, profileIndex) => {
            if (!this.profiles[profileName]) return;
            
            const profile = this.profiles[profileName];
            const ratings = profile.ratings;
            const color = colors[profileIndex % colors.length];
            const strokeColor = color.replace('0.6)', '1)');
            
            const points = [];
            
            characteristics.forEach((char, index) => {
                const angle = index * angleStep - Math.PI / 2;
                const value = ratings[char] || 0;
                const radius = (maxRadius * value) / maxValue;
                const pointX = center + Math.cos(angle) * radius;
                const pointY = center + Math.sin(angle) * radius;
                points.push({ x: pointX, y: pointY, value });
            });
            
            if (points.length > 0) {
                // Create the filled polygon
                const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
                const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');
                polygon.setAttribute('points', pointsStr);
                polygon.setAttribute('fill', color);
                polygon.setAttribute('stroke', strokeColor);
                polygon.setAttribute('stroke-width', '2');
                svg.appendChild(polygon);
                
                // Add dots at each point
                points.forEach(point => {
                    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    circle.setAttribute('cx', point.x);
                    circle.setAttribute('cy', point.y);
                    circle.setAttribute('r', '3');
                    circle.setAttribute('fill', strokeColor);
                    svg.appendChild(circle);
                });
            }
        });
        
        // Clear container and add SVG
        container.innerHTML = '';
        container.appendChild(svg);
        
        // Add title
        const title = document.createElement('h3');
        title.textContent = `Team Analysis: ${profileNames.join(', ')}`;
        title.style.textAlign = 'center';
        title.style.marginTop = '10px';
        container.appendChild(title);
        
        // Add legend
        const legend = document.createElement('div');
        legend.style.textAlign = 'center';
        legend.style.marginTop = '10px';
        
        profileNames.forEach((profileName, index) => {
            const color = colors[index % colors.length].replace('0.6)', '1)');
            const legendItem = document.createElement('span');
            legendItem.style.marginRight = '15px';
            legendItem.innerHTML = `<span style="display: inline-block; width: 12px; height: 12px; background-color: ${color}; margin-right: 5px; border-radius: 2px;"></span>${profileName}`;
            legend.appendChild(legendItem);
        });
        
        container.appendChild(legend);
    }
}

// Initialize app
console.log('[NURO-000] Starting Nuro application...');
const app = new NuroApp();