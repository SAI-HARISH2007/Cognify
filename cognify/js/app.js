// js/app.js - Main Application Logic

class CogniFiApp {
    constructor() {
        this.currentTheme = 'light';
        this.currentPage = 'dashboard';
        this.moodData = this.loadData('cognifi_mood_data', []);
        this.healthData = this.loadData('cognifi_health_data', {});
        this.userSettings = this.loadData('cognifi_settings', {
            theme: 'light',
            notifications: true,
            firstName: '',
            emergencyContacts: []
        });
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadTheme();
        this.loadInitialPage();
        this.setupNotifications();
    }

    setupEventListeners() {
        // Theme toggle
        document.addEventListener('keydown', (e) => {
            if (e.altKey && e.key === 't') {
                this.toggleTheme();
            }
        });

        // Page navigation shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.altKey) {
                switch(e.key) {
                    case '1': this.loadPage('dashboard'); break;
                    case '2': this.loadPage('physical-wellness'); break;
                    case '3': this.loadPage('mental-wellness'); break;
                    case '4': this.loadPage('analytics'); break;
                }
            }
        });
    }

    loadData(key, defaultValue) {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : defaultValue;
        } catch (error) {
            console.warn(`Error loading ${key}:`, error);
            return defaultValue;
        }
    }

    saveData(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error(`Error saving ${key}:`, error);
        }
    }

    loadTheme() {
        this.currentTheme = this.userSettings.theme || 'light';
        document.body.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
        
        this.userSettings.theme = this.currentTheme;
        this.saveData('cognifi_settings', this.userSettings);
        
        this.showNotification(`Switched to ${this.currentTheme} theme`, 'success');
    }

    updateThemeIcon() {
        const icon = document.getElementById('theme-icon');
        if (icon) {
            icon.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
        }
    }

    async loadPage(pageId) {
        try {
            console.log(`Loading page: ${pageId}`);
            
            // Update navigation
            this.updateNavigation(pageId);
            
            // Update page title
            this.updatePageTitle(pageId);
            
            // Show loading
            this.showLoading();
            
            // Load page content
            console.log(`Getting content for page: ${pageId}`);
            const content = await this.getPageContent(pageId);
            console.log(`Content loaded for ${pageId}, length:`, content.length);
            
            // Update content with animation
            setTimeout(() => {
                const contentArea = document.getElementById('content-area');
                if (contentArea) {
                    console.log(`Updating content area for ${pageId}`);
                    contentArea.innerHTML = content;
                    contentArea.classList.add('fade-in');
                    
                    // Initialize page-specific features
                    console.log(`Initializing features for ${pageId}`);
                    this.initializePageFeatures(pageId);
                } else {
                    console.error('Content area not found');
                }
            }, 300);

            this.currentPage = pageId;
            console.log(`Page loaded successfully: ${pageId}`);
            
        } catch (error) {
            console.error('Error loading page:', error);
            this.showNotification('Error loading page. Please try again.', 'error');
        }
    }

    updateNavigation(pageId) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to current nav item
        const activeNav = document.querySelector(`[onclick="loadPage('${pageId}')"]`);
        if (activeNav) {
            activeNav.classList.add('active');
        }
    }

    updatePageTitle(pageId) {
        const titles = {
            'dashboard': 'Health Dashboard',
            'physical-wellness': 'NutriFitDoc - Physical Health',
            'mental-wellness': 'Mental Health Assistant',
            'analytics': 'Health Analytics',
            'settings': 'Settings'
        };
        
        const pageTitle = document.getElementById('page-title');
        if (pageTitle) {
            pageTitle.textContent = titles[pageId] || 'CogniFi';
        }
    }

    showLoading() {
        const contentArea = document.getElementById('content-area');
        if (contentArea) {
            contentArea.innerHTML = `
                <div class="loading-spinner">
                    <div class="spinner"></div>
                    <p>Loading...</p>
                </div>
            `;
        }
    }

    async getPageContent(pageId) {
        switch(pageId) {
            case 'dashboard':
                return await this.loadDashboardContent();
            case 'physical-wellness':
                return await this.loadPhysicalWellnessContent();
            case 'mental-wellness':
                return await this.loadMentalWellnessContent();
            case 'analytics':
                return await this.loadAnalyticsContent();
            case 'settings':
                return await this.loadSettingsContent();
            default:
                return '<div class="card"><h3>Page not found</h3><p>The requested page could not be loaded.</p></div>';
        }
    }

    async loadDashboardContent() {
        const dashboard = new Dashboard(this);
        return dashboard.render();
    }

    async loadPhysicalWellnessContent() {
        if (typeof PhysicalHealth === 'undefined') {
            return '<div class="card"><h3>Loading...</h3><p>Physical Health component is loading...</p></div>';
        }
        const physical = new PhysicalHealth(this);
        return physical.render();
    }

    async loadMentalWellnessContent() {
        const mental = new MentalHealth(this);
        return mental.render();
    }

    async loadAnalyticsContent() {
        const analytics = new MoodTracker(this);
        return analytics.render();
    }

    async loadSettingsContent() {
        return `
            <div class="card">
                <h3>Settings</h3>
                <div class="settings-grid">
                    <div class="setting-item">
                        <label>Theme Preference</label>
                        <button onclick="app.toggleTheme()" class="btn btn-secondary">
                            ${this.currentTheme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
                        </button>
                    </div>
                    <div class="setting-item">
                        <label>Notifications</label>
                        <button onclick="app.toggleNotifications()" class="btn btn-secondary">
                            ${this.userSettings.notifications ? 'Disable' : 'Enable'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    initializePageFeatures(pageId) {
        switch(pageId) {
            case 'dashboard':
                if (window.Dashboard) {
                    const dashboard = new Dashboard(this);
                    dashboard.initialize();
                }
                break;
            case 'physical-wellness':
                if (window.PhysicalHealth) {
                    const physical = new PhysicalHealth(this);
                    physical.initialize();
                }
                break;
            case 'mental-wellness':
                if (window.MentalHealth) {
                    const mental = new MentalHealth(this);
                    mental.initialize();
                }
                break;
            case 'analytics':
                if (window.MoodTracker) {
                    const analytics = new MoodTracker(this);
                    analytics.initialize();
                }
                break;
        }
    }

    loadInitialPage() {
        this.loadPage('dashboard');
    }

    setupNotifications() {
        // Check for pending medicine reminders
        this.checkMedicineReminders();
        
        // Set up periodic checks
        setInterval(() => {
            this.checkMedicineReminders();
        }, 60000); // Check every minute
    }

    checkMedicineReminders() {
        // Implementation will be in physical-health.js
        if (window.PhysicalHealth) {
            const physical = new PhysicalHealth(this);
            physical.checkReminders();
        }
    }

    // Mood Management
    addMoodEntry(rating, note = '') {
        const today = new Date().toISOString().split('T')[0];
        
        // Remove existing entry for today
        this.moodData = this.moodData.filter(entry => entry.date !== today);
        
        // Add new entry
        this.moodData.push({
            date: today,
            mood: rating,
            note: note,
            timestamp: Date.now()
        });

        this.saveData('cognifi_mood_data', this.moodData);
        this.updateMoodIndicator(rating);
        
        return true;
    }

    getMoodAverage(days = 7) {
        if (this.moodData.length === 0) return 0;
        
        const recent = this.moodData
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, days);
        
        return recent.reduce((sum, entry) => sum + entry.mood, 0) / recent.length;
    }

    updateMoodIndicator(rating) {
        const moods = {
            1: { emoji: '😢', text: 'Having a tough day' },
            2: { emoji: '😔', text: 'Feeling low' },
            3: { emoji: '😐', text: 'Doing okay' },
            4: { emoji: '😊', text: 'Feeling good' },
            5: { emoji: '😄', text: 'Feeling great!' }
        };

        const moodEmoji = document.getElementById('current-mood');
        const moodText = document.getElementById('mood-text');
        
        if (moodEmoji && moodText && moods[rating]) {
            moodEmoji.textContent = moods[rating].emoji;
            moodText.textContent = moods[rating].text;
        }
    }

    // Notification System
    showNotification(message, type = 'success', duration = 3000) {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="flex flex-between">
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="modal-close">×</button>
            </div>
        `;

        container.appendChild(notification);

        // Auto remove
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, duration);
    }

    showNotifications() {
        const notifications = this.getRecentNotifications();
        const content = `
            <div class="notification-panel">
                <h4>Recent Notifications</h4>
                ${notifications.length > 0 ? 
                    notifications.map(notif => `
                        <div class="notification-item">
                            <div class="notification-icon">${notif.icon}</div>
                            <div class="notification-content">
                                <div class="notification-title">${notif.title}</div>
                                <div class="notification-time">${notif.time}</div>
                            </div>
                        </div>
                    `).join('') :
                    '<p class="text-secondary">No recent notifications</p>'
                }
            </div>
        `;
        
        this.createModal('Notifications', content);
    }

    getRecentNotifications() {
        // Mock notifications - in real app, these would come from various sources
        return [
            {
                icon: '💊',
                title: 'Time to take your Metformin',
                time: '10 minutes ago'
            },
            {
                icon: '🚶‍♀️',
                title: 'Great job on your 8,000 steps today!',
                time: '2 hours ago'
            },
            {
                icon: '🧘‍♀️',
                title: 'Daily meditation reminder',
                time: '4 hours ago'
            }
        ];
    }

    // Modal System
    createModal(title, content, options = {}) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">${title}</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                ${options.showFooter ? `
                    <div class="modal-footer">
                        ${options.footerContent || ''}
                    </div>
                ` : ''}
            </div>
        `;

        document.body.appendChild(modal);

        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        return modal;
    }

    // Settings Management
    toggleNotifications() {
        this.userSettings.notifications = !this.userSettings.notifications;
        this.saveData('cognifi_settings', this.userSettings);
        this.showNotification(
            `Notifications ${this.userSettings.notifications ? 'enabled' : 'disabled'}`,
            'success'
        );
    }

    // Utility Methods
    formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    formatTime(date) {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    calculateStreak(data, dateField = 'date') {
        if (data.length === 0) return 0;
        
        const sortedData = data.sort((a, b) => new Date(b[dateField]) - new Date(a[dateField]));
        let streak = 0;
        const today = new Date();
        
        for (let i = 0; i < sortedData.length; i++) {
            const entryDate = new Date(sortedData[i][dateField]);
            const expectedDate = new Date(today);
            expectedDate.setDate(today.getDate() - i);
            
            if (entryDate.toDateString() === expectedDate.toDateString()) {
                streak++;
            } else {
                break;
            }
        }
        
        return streak;
    }

    // Export/Import Data
    exportData() {
        const data = {
            mood: this.moodData,
            health: this.healthData,
            settings: this.userSettings,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cognifi-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showNotification('Data exported successfully', 'success');
    }

    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.mood) this.moodData = data.mood;
                if (data.health) this.healthData = data.health;
                if (data.settings) this.userSettings = { ...this.userSettings, ...data.settings };
                
                // Save imported data
                this.saveData('cognifi_mood_data', this.moodData);
                this.saveData('cognifi_health_data', this.healthData);
                this.saveData('cognifi_settings', this.userSettings);
                
                this.showNotification('Data imported successfully', 'success');
                
                // Reload current page to reflect changes
                this.loadPage(this.currentPage);
                
            } catch (error) {
                console.error('Import error:', error);
                this.showNotification('Error importing data', 'error');
            }
        };
        reader.readAsText(file);
    }
}

// Global functions for onclick handlers
function loadPage(pageId) {
    if (window.app) {
        window.app.loadPage(pageId);
    }
}

function toggleTheme() {
    if (window.app) {
        window.app.toggleTheme();
    }
}

function showNotifications() {
    if (window.app) {
        window.app.showNotifications();
    }
}

function logMood(rating) {
    if (window.app) {
        const note = document.getElementById('mood-note')?.value || '';
        window.app.addMoodEntry(rating, note);
        
        // Clear note field
        const noteField = document.getElementById('mood-note');
        if (noteField) noteField.value = '';
        
        // Update UI
        document.querySelectorAll('.mood-option').forEach(btn => btn.classList.remove('selected'));
        document.querySelectorAll(`[data-mood="${rating}"]`).forEach(btn => btn.classList.add('selected'));
        
        window.app.showNotification(`Mood logged: ${rating}/5`, 'success');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new CogniFiApp();
    
    // Expose app globally for console debugging
    if (typeof process !== 'undefined' && process?.env?.NODE_ENV === 'development') {
        window.CogniFi = window.app;
    }
});