class ExpertiseManager {
    constructor() {
        this.expertises = this.loadFromStorage();
        this.currentFilter = 'in_progress';
        this.currentSort = 'dueDate';
        this.initializeEventListeners();
        this.renderExpertises();
    }

    initializeEventListeners() {
        const dropZone = document.getElementById('dropZone');
        const fileInput = document.getElementById('fileInput');
        const selectFilesBtn = document.getElementById('selectFilesBtn');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const sortSelect = document.getElementById('sortSelect');
        const exportBtn = document.getElementById('exportBtn');
        const importBtn = document.getElementById('importBtn');
        const importFileInput = document.getElementById('importFileInput');

        // Drag and drop
        dropZone.addEventListener('dragover', this.handleDragOver.bind(this));
        dropZone.addEventListener('dragleave', this.handleDragLeave.bind(this));
        dropZone.addEventListener('drop', this.handleDrop.bind(this));
        dropZone.addEventListener('click', () => fileInput.click());

        // File selection
        selectFilesBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', this.handleFileSelect.bind(this));

        // Filters
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.status;
                this.renderExpertises();
            });
        });

        // Sort
        sortSelect.addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderExpertises();
        });

        // Data management
        exportBtn.addEventListener('click', () => this.exportData());
        importBtn.addEventListener('click', () => importFileInput.click());
        importFileInput.addEventListener('change', (e) => this.importData(e));
    }

    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    }

    handleDragLeave(e) {
        e.currentTarget.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');
        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
        e.target.value = '';
    }

    async processFiles(files) {
        const docxFiles = files.filter(file => file.name.endsWith('.docx'));
        
        for (const file of docxFiles) {
            try {
                const text = await this.extractTextFromDocx(file);
                const dueDate = this.extractDueDateFromText(text);
                
                const expertise = {
                    id: Date.now() + Math.random(),
                    fileName: file.name,
                    uploadDate: new Date().toISOString(),
                    dueDate: dueDate,
                    status: 'new',
                    content: text
                };

                this.expertises.push(expertise);
            } catch (error) {
                console.error('Erreur lors du traitement du fichier:', file.name, error);
                alert(`Erreur lors du traitement de ${file.name}`);
            }
        }

        this.saveToStorage();
        this.renderExpertises();
    }

    async extractTextFromDocx(file) {
        // Simulation d'extraction de texte depuis un fichier DOCX
        // En production, vous utiliseriez une bibliothèque comme mammoth.js
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
                // Simulation - en réalité il faudrait parser le XML du docx
                const simulatedText = `Document: ${file.name}\n(date limite de remise du rapport : ${this.generateRandomDate()})`;
                resolve(simulatedText);
            };
            reader.readAsArrayBuffer(file);
        });
    }

    extractDueDateFromText(text) {
        // Recherche du pattern "(date limite de remise du rapport : DD/MM/YYYY)"
        const datePattern = /\(date limite de remise du rapport :\s*(\d{2}\/\d{2}\/\d{4})\)/i;
        const match = text.match(datePattern);
        
        if (match) {
            const dateStr = match[1];
            const [day, month, year] = dateStr.split('/');
            return new Date(year, month - 1, day).toISOString();
        }
        
        return null;
    }

    generateRandomDate() {
        // Génère une date aléatoire pour la simulation
        const dates = ['09/11/2025', '15/12/2025', '03/01/2026', '22/02/2026'];
        return dates[Math.floor(Math.random() * dates.length)];
    }

    updateExpertiseStatus(id, newStatus) {
        const expertise = this.expertises.find(e => e.id === id);
        if (expertise) {
            expertise.status = newStatus;
            this.saveToStorage();
            this.renderExpertises();
        }
    }

    deleteExpertise(id) {
        const expertise = this.expertises.find(e => e.id === id);
        if (expertise) {
            const confirmDelete = confirm(`Êtes-vous sûr de vouloir supprimer "${expertise.fileName}" ?`);
            if (confirmDelete) {
                this.expertises = this.expertises.filter(e => e.id !== id);
                this.saveToStorage();
                this.renderExpertises();
            }
        }
    }

    getFilteredExpertises() {
        let filtered = this.expertises;
        
        if (this.currentFilter === 'in_progress') {
            // "En cours" = tout sauf "completed"
            filtered = filtered.filter(e => e.status !== 'completed');
        } else if (this.currentFilter !== 'all') {
            filtered = filtered.filter(e => e.status === this.currentFilter);
        }

        // Tri selon le critère sélectionné
        return filtered.sort((a, b) => {
            switch (this.currentSort) {
                case 'dueDate':
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                
                case 'uploadDate':
                    return new Date(b.uploadDate) - new Date(a.uploadDate);
                
                case 'fileName':
                    return a.fileName.localeCompare(b.fileName);
                
                default:
                    return 0;
            }
        });
    }

    renderExpertises() {
        const container = document.getElementById('expertiseList');
        const expertises = this.getFilteredExpertises();

        if (expertises.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>Aucune expertise</h3>
                    <p>Glissez des documents pour commencer</p>
                </div>
            `;
            return;
        }

        container.innerHTML = expertises.map(expertise => this.createExpertiseCard(expertise)).join('');

        // Ajouter les event listeners pour les selects
        container.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const id = parseFloat(e.target.dataset.id);
                this.updateExpertiseStatus(id, e.target.value);
            });
        });

        // Ajouter les event listeners pour les boutons de suppression
        container.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseFloat(e.target.dataset.id);
                this.deleteExpertise(id);
            });
        });
    }

    createExpertiseCard(expertise) {
        const dueDate = expertise.dueDate ? new Date(expertise.dueDate) : null;
        const dueDateStr = dueDate ? dueDate.toLocaleDateString('fr-FR') : 'Non définie';
        const urgencyClass = this.getUrgencyClass(dueDate);
        const progress = this.getProgress(expertise.status);

        return `
            <div class="expertise-card">
                <div class="expertise-header">
                    <div class="expertise-title">${expertise.fileName}</div>
                    <div class="header-controls">
                        <select class="status-select" data-id="${expertise.id}">
                            <option value="new" ${expertise.status === 'new' ? 'selected' : ''}>Nouveau</option>
                            <option value="reading1" ${expertise.status === 'reading1' ? 'selected' : ''}>1ère relecture</option>
                            <option value="reading2" ${expertise.status === 'reading2' ? 'selected' : ''}>2ème relecture</option>
                            <option value="reading3" ${expertise.status === 'reading3' ? 'selected' : ''}>3ème relecture</option>
                            <option value="completed" ${expertise.status === 'completed' ? 'selected' : ''}>Terminé</option>
                        </select>
                        <button class="delete-btn" data-id="${expertise.id}" title="Supprimer">🗑️</button>
                    </div>
                </div>
                <div class="expertise-details">
                    <div class="detail-row">
                        <span class="detail-label">Date d'ajout:</span>
                        <span class="detail-value">${new Date(expertise.uploadDate).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date limite:</span>
                        <span class="detail-value due-date ${urgencyClass}">${dueDateStr}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Statut:</span>
                        <span class="detail-value">${this.getStatusLabel(expertise.status)}</span>
                    </div>
                </div>
                <div class="progress-indicator">
                    <div class="progress-bar" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }

    getUrgencyClass(dueDate) {
        if (!dueDate) return 'normal';
        
        const now = new Date();
        const timeDiff = dueDate - now;
        const daysDiff = timeDiff / (1000 * 60 * 60 * 24);

        if (daysDiff < 7) return 'urgent';
        if (daysDiff < 30) return 'warning';
        return 'normal';
    }

    getProgress(status) {
        const progressMap = {
            'new': 0,
            'reading1': 25,
            'reading2': 50,
            'reading3': 75,
            'completed': 100
        };
        return progressMap[status] || 0;
    }

    getStatusLabel(status) {
        const labels = {
            'new': 'Nouveau',
            'reading1': '1ère relecture',
            'reading2': '2ème relecture',
            'reading3': '3ème relecture',
            'completed': 'Terminé'
        };
        return labels[status] || status;
    }

    saveToStorage() {
        localStorage.setItem('expertises', JSON.stringify(this.expertises));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('expertises');
        return saved ? JSON.parse(saved) : [];
    }

    exportData() {
        const data = {
            expertises: this.expertises,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `marcoassistance-expertises-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('Base de données sauvegardée avec succès !');
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.expertises && Array.isArray(data.expertises)) {
                    const confirmImport = confirm(
                        `Voulez-vous importer ${data.expertises.length} expertise(s) ?\n` +
                        `Cela remplacera toutes les données actuelles.\n` +
                        `Date de la sauvegarde : ${data.exportDate ? new Date(data.exportDate).toLocaleString('fr-FR') : 'Inconnue'}`
                    );
                    
                    if (confirmImport) {
                        this.expertises = data.expertises;
                        this.saveToStorage();
                        this.renderExpertises();
                        alert('Base de données importée avec succès !');
                    }
                } else {
                    alert('Fichier invalide. Veuillez sélectionner un fichier de sauvegarde valide.');
                }
            } catch (error) {
                alert('Erreur lors de l\'importation. Le fichier semble corrompu.');
                console.error('Import error:', error);
            }
        };
        
        reader.readAsText(file);
        event.target.value = '';
    }
}

// Initialiser l'application
document.addEventListener('DOMContentLoaded', () => {
    new ExpertiseManager();
});