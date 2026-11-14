// js/physical-health.js - NutriFitDoc Physical Health Component

class PhysicalHealth {
    constructor(app) {
        this.app = app;
        this.medicines = this.loadMedicines();
        this.nutritionData = this.loadNutritionData();
        this.fitnessData = this.loadFitnessData();
        this.chatHistory = [];
    }

    loadMedicines() {
        return this.app.loadData('cognifi_medicines', [
            {
                id: 1,
                name: 'Metformin 500mg',
                time: '14:00',
                description: 'After lunch',
                taken: false,
                frequency: 'daily'
            },
            {
                id: 2,
                name: 'Vitamin D3',
                time: '20:00',
                description: 'After dinner',
                taken: false,
                frequency: 'daily'
            },
            {
                id: 3,
                name: 'Blood Pressure Medication',
                time: '08:00',
                description: 'Before breakfast',
                taken: true,
                frequency: 'daily'
            }
        ]);
    }

    loadNutritionData() {
        return this.app.loadData('cognifi_nutrition', {
            dailyGoals: {
                calories: 2000,
                protein: 150,
                carbs: 200,
                fats: 65,
                fiber: 25,
                water: 8
            },
            todayIntake: {
                calories: 1450,
                protein: 95,
                carbs: 145,
                fats: 48,
                fiber: 18,
                water: 6
            }
        });
    }

    loadFitnessData() {
        return this.app.loadData('cognifi_fitness', {
            steps: 6847,
            stepsGoal: 10000,
            activeMinutes: 23,
            activeGoal: 30,
            caloriesBurned: 245,
            workouts: [
                { type: 'Walk', duration: 15, date: new Date().toISOString() },
                { type: 'Stretching', duration: 8, date: new Date().toISOString() }
            ]
        });
    }

    render() {
        return `
            ${this.renderHeader()}
            ${this.renderHealthGrid()}
            ${this.renderHealthChat()}
            ${this.renderEmergencyContacts()}
        `;
    }

    renderHeader() {
        return `
            <div class="health-hero">
                <h2 style="margin-bottom: 0.5rem; font-size: 2.5rem; font-weight: 800;">🏥 NutriFitDoc</h2>
                <p style="opacity: 0.9; font-size: 1.2rem; max-width: 600px;">Your 24/7 Digital Health Assistant. Track your vitals, medications, and nutrition in one place.</p>
            </div>

            <div class="metrics-container">
                <div class="metric-card">
                    <div class="metric-icon">💊</div>
                    <div class="metric-value">${this.getMedicinesTakenToday()}/${this.medicines.length}</div>
                    <div class="metric-label">Medicines Today</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">👣</div>
                    <div class="metric-value">${this.formatNumber(this.fitnessData.steps)}</div>
                    <div class="metric-label">Steps Today</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">💧</div>
                    <div class="metric-value">${this.nutritionData.todayIntake.water}/8</div>
                    <div class="metric-label">Glasses Water</div>
                </div>
            </div>
        `;
    }

    renderHealthGrid() {
        return `
            <div class="health-grid grid grid-3">
                ${this.renderMedicineTracker()}
                ${this.renderNutritionAssistant()}
                ${this.renderFitnessTracker()}
            </div>
        `;
    }

    renderMedicineTracker() {
        return `
            <div class="card health-card">
                <div class="card-header">
                    <span class="card-icon">💊</span>
                    <div>
                        <h3 class="card-title">Medicine Tracker</h3>
                        <p class="card-subtitle">Never miss your medications</p>
                    </div>
                </div>
                
                <div class="medicine-list" id="medicine-list">
                    ${this.medicines.map(medicine => `
                        <div class="medicine-item ${medicine.taken ? 'taken' : ''}" data-id="${medicine.id}">
                            <div class="med-info">
                                <strong>${medicine.name}</strong>
                                <div class="med-time">${this.formatTime24to12(medicine.time)} - ${medicine.description}</div>
                            </div>
                            <div class="actions" style="display: flex; gap: 8px; align-items: center;">
                                <button class="btn ${medicine.taken ? 'btn-success' : 'btn-warning'}" 
                                        style="min-width: 100px; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem;"
                                        onclick="toggleMedicine(${medicine.id})"
                                        ${medicine.taken ? 'disabled' : ''}>
                                    ${medicine.taken ? '✓ Taken' : 'Take Now'}
                                </button>
                                <button class="btn" onclick="deleteMedicine(${medicine.id})" style="background: none; border: none; font-size: 1.2rem; cursor: pointer; padding: 0 0.5rem;" title="Delete">
                                    🗑️
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <button class="btn btn-primary btn-block" onclick="addNewMedicine()" style="margin-top: 1rem;">
                    + Add Medicine
                </button>
            </div>
        `;
    }

    renderNutritionAssistant() {
        const calories = this.nutritionData.todayIntake.calories;
        const caloriesGoal = this.nutritionData.dailyGoals.calories;
        const caloriesPercent = Math.round((calories / caloriesGoal) * 100);

        return `
            <div class="card health-card">
                <div class="card-header">
                    <span class="card-icon">🍎</span>
                    <div>
                        <h3 class="card-title">Nutrition Assistant</h3>
                        <p class="card-subtitle">Smart food recommendations</p>
                    </div>
                </div>
                
                <div class="nutrition-overview">
                    <div class="calorie-counter">
                        <div style="font-size: 2.5rem; font-weight: 800; color: var(--primary);">${calories}</div>
                        <div style="color: var(--text-secondary); margin-bottom: 1rem; font-weight: 500;">of ${caloriesGoal} calories</div>
                        <div class="progress-container" style="height: 12px;">
                            <div class="progress-bar" style="width: ${Math.min(caloriesPercent, 100)}%; background: var(--gradient-primary);"></div>
                        </div>
                    </div>
                    
                    <div class="macro-grid">
                        <div class="macro-item" style="background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2);">
                            <div style="font-weight: 700; color: #3b82f6;">Protein</div>
                            <div style="color: var(--text); font-size: 1.1rem;">${this.nutritionData.todayIntake.protein}g</div>
                            <div style="font-size: 0.8rem; opacity: 0.7;">/ ${this.nutritionData.dailyGoals.protein}g</div>
                        </div>
                        <div class="macro-item" style="background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2);">
                            <div style="font-weight: 700; color: #10b981;">Carbs</div>
                            <div style="color: var(--text); font-size: 1.1rem;">${this.nutritionData.todayIntake.carbs}g</div>
                            <div style="font-size: 0.8rem; opacity: 0.7;">/ ${this.nutritionData.dailyGoals.carbs}g</div>
                        </div>
                        <div class="macro-item" style="background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.2);">
                            <div style="font-weight: 700; color: #f59e0b;">Fats</div>
                            <div style="color: var(--text); font-size: 1.1rem;">${this.nutritionData.todayIntake.fats}g</div>
                            <div style="font-size: 0.8rem; opacity: 0.7;">/ ${this.nutritionData.dailyGoals.fats}g</div>
                        </div>
                        <div class="macro-item" style="background: rgba(99, 102, 241, 0.1); border: 1px solid rgba(99, 102, 241, 0.2);">
                            <div style="font-weight: 700; color: #6366f1;">Water</div>
                            <div style="color: var(--text); font-size: 1.1rem;">${this.nutritionData.todayIntake.water}</div>
                            <div style="font-size: 0.8rem; opacity: 0.7;">/ ${this.nutritionData.dailyGoals.water} cups</div>
                        </div>
                    </div>
                </div>
                
                <div class="nutrition-actions">
                    <button class="btn btn-secondary" onclick="uploadFoodPhoto()">📸 Scan Food</button>
                    <button class="btn btn-secondary" onclick="logWaterIntake()">💧 Log Water</button>
                </div>
            </div>
        `;
    }

    renderFitnessTracker() {
        return `
            <div class="card health-card">
                <div class="card-header">
                    <span class="card-icon">🏃‍♀️</span>
                    <div>
                        <h3 class="card-title">Fitness Tracker</h3>
                        <p class="card-subtitle">Daily activity & workouts</p>
                    </div>
                </div>
                
                <div class="fitness-stats">
                    <div class="stat-row">
                        <div class="stat-info">
                            <div class="stat-header">Steps</div>
                            <div class="stat-value" style="font-size: 1.5rem;">${this.formatNumber(this.fitnessData.steps)}</div>
                        </div>
                        <div style="width: 100px; height: 100px; position: relative; display: flex; align-items: center; justify-content: center;">
                            <!-- Simple circle progress representation -->
                            <div style="width: 80px; height: 80px; border-radius: 50%; border: 8px solid var(--surface); border-top-color: var(--primary); transform: rotate(${Math.min((this.fitnessData.steps / 10000) * 360, 360)}deg);"></div>
                            <div style="position: absolute; font-size: 1.5rem;">👣</div>
                        </div>
                    </div>
                    
                    <div class="stat-row">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; width: 100%;">
                            <span class="stat-header">Active Minutes</span>
                            <span class="stat-value">${this.fitnessData.activeMinutes} / 60 min</span>
                        </div>
                        <div class="progress-container" style="height: 10px; width: 100%;">
                            <div class="progress-bar" style="width: ${Math.min((this.fitnessData.activeMinutes / 60) * 100, 100)}%; background: linear-gradient(90deg, #f59e0b, #d97706);"></div>
                        </div>
                    </div>
                    
                    <div class="stat-row">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; width: 100%;">
                            <span class="stat-header">Calories Burned</span>
                            <span class="stat-value">${this.fitnessData.caloriesBurned} kcal</span>
                        </div>
                        <div class="progress-container" style="height: 10px; width: 100%;">
                            <div class="progress-bar" style="width: ${Math.min((this.fitnessData.caloriesBurned / 500) * 100, 100)}%; background: linear-gradient(90deg, #ef4444, #b91c1c);"></div>
                        </div>
                    </div>
                </div>
                
                <button class="btn btn-primary btn-block" onclick="startWorkout()">
                    Start Workout
                </button>
            </div>
        `;
    }

    renderHealthChat() {
        return `
            <div class="chat-container">
                <div class="card-header">
                    <span class="card-icon">🩺</span>
                    <div>
                        <h3 class="card-title">Dr. CogniFi - AI Health Assistant</h3>
                        <p class="card-subtitle">Ask me anything about your health, medications, or nutrition</p>
                    </div>
                </div>
                
                <div class="chat-messages" id="health-chat-messages">
                    <div class="message bot">
                        Hello! I'm Dr. CogniFi, your AI health assistant. I can help you with:<br><br>
                        • 💊 Medication reminders and information<br>
                        • 🍎 Nutrition advice and meal planning<br>
                        • 🏃‍♀️ Exercise recommendations<br>
                        • 🩺 General health questions<br><br>
                        How can I assist you with your health today?
                    </div>
                </div>
                
                <div class="chat-input-area">
                    <input type="text" id="health-chat-input" placeholder="Ask about medications, nutrition, exercise..." class="chat-input" onkeypress="handleHealthChatKeyPress(event)">
                    <button onclick="sendHealthMessage()" class="send-btn">➤</button>
                </div>
            </div>
        `;
    }

    renderEmergencyContacts() {
        return `
            <div class="card emergency-card">
                <div class="emergency-bg-icon">🚨</div>
                <div style="position: relative; z-index: 2;">
                    <div class="card-header no-border">
                        <span class="emergency-header-icon">🚨</span>
                        <div>
                            <h3 class="emergency-title">Emergency Contacts</h3>
                            <p class="emergency-subtitle">Quick access to help when you need it</p>
                        </div>
                    </div>
                    
                    <div class="emergency-grid">
                        <button class="emergency-btn" onclick="callEmergency('911')">
                            <div class="emergency-icon">📞</div>
                            <div>Emergency: 911</div>
                        </button>
                        <button class="emergency-btn" onclick="callFamily()">
                            <div class="emergency-icon">👨‍👩‍👧‍👦</div>
                            <div>Call Family</div>
                        </button>
                        <button class="emergency-btn" onclick="callDoctor()">
                            <div class="emergency-icon">👩‍⚕️</div>
                            <div>Your Doctor</div>
                        </button>
                        <button class="emergency-btn" onclick="findNearbyHospital()">
                            <div class="emergency-icon">🏥</div>
                            <div>Find Hospital</div>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    initialize() {
        this.addStyles();
        this.setupEventListeners();
        this.checkReminders();
        this.focusChatInput();
    }



    setupEventListeners() {
        // Set up periodic medicine reminders
        setInterval(() => {
            this.checkReminders();
        }, 60000); // Check every minute
    }

    focusChatInput() {
        setTimeout(() => {
            const input = document.getElementById('health-chat-input');
            if (input) input.focus();
        }, 100);
    }

    checkReminders() {
        const now = new Date();
        const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
        
        this.medicines.forEach(medicine => {
            if (!medicine.taken && medicine.time === currentTime) {
                this.showMedicineReminder(medicine);
            }
        });
    }

    showMedicineReminder(medicine) {
        if (this.app.userSettings.notifications) {
            this.app.showNotification(
                `Time to take ${medicine.name}`,
                'warning',
                10000
            );
        }
    }

    getMedicinesTakenToday() {
        return this.medicines.filter(med => med.taken).length;
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    formatTime24to12(time24) {
        const [hours, minutes] = time24.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
    }
}

// Global functions for physical health interactions
function toggleMedicine(medicineId) {
    if (window.app?.currentPage === 'physical-wellness') {
        const physical = new PhysicalHealth(window.app);
        physical.medicines = physical.loadMedicines();
        
        const medicine = physical.medicines.find(med => med.id === medicineId);
        if (medicine && !medicine.taken) {
            medicine.taken = true;
            window.app.saveData('cognifi_medicines', physical.medicines);
            window.app.showNotification(`${medicine.name} marked as taken!`, 'success');
            
            // Update UI
            const medicineItem = document.querySelector(`[data-id="${medicineId}"]`);
            if (medicineItem) {
                medicineItem.classList.add('taken');
                const button = medicineItem.querySelector('button');
                button.textContent = '✓ Taken';
                button.className = 'btn-taken';
                button.disabled = true;
            }
        }
    }
}

function addNewMedicine() {
    if (window.app) {
        const content = `
            <div style="padding: 2rem;">
                <h4 style="margin-bottom: 1.5rem;">Add New Medicine</h4>
                <div class="input-group">
                    <label class="input-label">Medicine Name</label>
                    <input type="text" id="medicine-name" class="input-field" placeholder="e.g., Aspirin 100mg">
                </div>
                <div class="input-group">
                    <label class="input-label">Time</label>
                    <input type="time" id="medicine-time" class="input-field">
                </div>
                <div class="input-group">
                    <label class="input-label">Description</label>
                    <input type="text" id="medicine-description" class="input-field" placeholder="e.g., After breakfast">
                </div>
                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <button onclick="saveMedicine()" class="btn btn-primary flex-1">Add Medicine</button>
                    <button onclick="document.querySelector('.modal-overlay').remove()" class="btn btn-secondary">Cancel</button>
                </div>
            </div>
        `;
        
        window.app.createModal('Add Medicine', content);
    }
}

function saveMedicine() {
    const name = document.getElementById('medicine-name').value.trim();
    const time = document.getElementById('medicine-time').value;
    const description = document.getElementById('medicine-description').value.trim();
    
    if (name && time && description) {
        if (window.app) {
            const physical = new PhysicalHealth(window.app);
            const medicines = physical.loadMedicines();
            
            const newMedicine = {
                id: Date.now(),
                name: name,
                time: time,
                description: description,
                taken: false,
                frequency: 'daily'
            };
            
            medicines.push(newMedicine);
            window.app.saveData('cognifi_medicines', medicines);
            window.app.showNotification('Medicine added successfully!', 'success');
            
            document.querySelector('.modal-overlay').remove();
            
            // Refresh page
            setTimeout(() => {
                window.app.loadPage('physical-wellness');
            }, 500);
        }
    } else {
        window.app?.showNotification('Please fill in all fields', 'warning');
    }
}

function uploadFoodPhoto() {
    window.app?.showNotification('Analyzing food photo...', 'info');
    
    setTimeout(() => {
        const foodAnalyses = [
            'Detected: Grilled chicken breast - 185 calories added!',
            'Detected: Caesar salad - 320 calories added!',
            'Detected: Quinoa bowl - 280 calories added!',
            'Detected: Salmon fillet - 250 calories added!',
            'Detected: Greek yogurt with berries - 150 calories added!'
        ];
        
        const analysis = foodAnalyses[Math.floor(Math.random() * foodAnalyses.length)];
        window.app?.showNotification(analysis, 'success');
    }, 2000);
}

function logWaterIntake() {
    window.app?.showNotification('Water intake logged! 💧', 'success');
}

function startWorkout() {
    const workouts = [
        '🚶‍♀️ Take a 15-minute brisk walk',
        '🧘‍♀️ Do 10 minutes of yoga stretches',
        '💪 Try 15 bodyweight squats and push-ups',
        '🏃‍♂️ Go up and down stairs for 5 minutes',
        '🤸‍♀️ Do arm circles and leg swings for 8 minutes'
    ];
    
    const randomWorkout = workouts[Math.floor(Math.random() * workouts.length)];
    alert(`Today's recommended activity:\n\n${randomWorkout}\n\nRemember to listen to your body and stay hydrated!`);
}

function logActivity() {
    window.app?.showNotification('Activity logged successfully! Keep up the great work! 💪', 'success');
}

function callEmergency(number) {
    alert(`Emergency services: ${number}\n\nThis would normally dial emergency services. Please call ${number} directly if you have a medical emergency.`);
}

function callFamily() {
    alert('This would call your emergency family contact.\nMake sure to set up your emergency contacts in your phone settings.');
}

function callDoctor() {
    alert('This would call your primary care doctor.\nPlease contact your healthcare provider directly for medical concerns.');
}

function findNearbyHospital() {
    alert('This would show nearby hospitals using your location.\nIn case of emergency, please call 911 or go to the nearest emergency room.');
}

// Health Chat Functions
function handleHealthChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendHealthMessage();
    }
}

// Make PhysicalHealth available globally
window.PhysicalHealth = PhysicalHealth;