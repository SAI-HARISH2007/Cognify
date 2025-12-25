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
            <div class="wellness-header card" style="background: var(--gradient-health); color: white; text-align: center; position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 8rem; opacity: 0.1;">🏥</div>
                <div style="position: relative; z-index: 2;">
                    <h2 style="margin-bottom: 0.5rem; font-size: 2.2rem; font-weight: 700;">🏥 NutriFitDoc</h2>
                    <p style="opacity: 0.9; font-size: 1.1rem;">Your 24/7 Digital Health Assistant</p>
                    <div style="margin-top: 1rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${this.getMedicinesTakenToday()}/${this.medicines.length}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Medicines Today</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${this.formatNumber(this.fitnessData.steps)}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Steps Today</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${this.nutritionData.todayIntake.water}/8</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Glasses Water</div>
                        </div>
                    </div>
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
                            <button class="${medicine.taken ? 'btn-taken' : 'btn-pending'}" 
                                    onclick="toggleMedicine(${medicine.id})"
                                    ${medicine.taken ? 'disabled' : ''}>
                                ${medicine.taken ? '✓ Taken' : 'Take Now'}
                            </button>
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
                    <div class="calorie-counter" style="text-align: center; margin-bottom: 1.5rem;">
                        <div style="font-size: 2rem; font-weight: bold; color: var(--primary);">${calories}</div>
                        <div style="color: var(--text-secondary); margin-bottom: 0.5rem;">of ${caloriesGoal} calories</div>
                        <div class="progress-container">
                            <div class="progress-bar" style="width: ${Math.min(caloriesPercent, 100)}%;"></div>
                        </div>
                    </div>
                    
                    <div class="macro-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                        <div class="macro-item">
                            <div style="font-weight: 600;">Protein</div>
                            <div style="color: var(--text-secondary);">${this.nutritionData.todayIntake.protein}g / ${this.nutritionData.dailyGoals.protein}g</div>
                        </div>
                        <div class="macro-item">
                            <div style="font-weight: 600;">Carbs</div>
                            <div style="color: var(--text-secondary);">${this.nutritionData.todayIntake.carbs}g / ${this.nutritionData.dailyGoals.carbs}g</div>
                        </div>
                        <div class="macro-item">
                            <div style="font-weight: 600;">Fats</div>
                            <div style="color: var(--text-secondary);">${this.nutritionData.todayIntake.fats}g / ${this.nutritionData.dailyGoals.fats}g</div>
                        </div>
                        <div class="macro-item">
                            <div style="font-weight: 600;">Water</div>
                            <div style="color: var(--text-secondary);">${this.nutritionData.todayIntake.water} / ${this.nutritionData.dailyGoals.water} glasses</div>
                        </div>
                    </div>
                </div>
                
                <div class="nutrition-actions" style="display: grid; gap: 0.5rem;">
                    <button class="btn btn-secondary" onclick="uploadFoodPhoto()">📸 Scan Food</button>
                    <button class="btn btn-secondary" onclick="logWaterIntake()">💧 Log Water</button>
                </div>
            </div>
        `;
    }

    renderFitnessTracker() {
        const stepsPercent = Math.round((this.fitnessData.steps / this.fitnessData.stepsGoal) * 100);
        const activePercent = Math.round((this.fitnessData.activeMinutes / this.fitnessData.activeGoal) * 100);

        return `
            <div class="card health-card">
                <div class="card-header">
                    <span class="card-icon">🏃‍♀️</span>
                    <div>
                        <h3 class="card-title">Fitness Tracker</h3>
                        <p class="card-subtitle">Daily activity goals</p>
                    </div>
                </div>
                
                <div class="fitness-stats">
                    <div class="stat-item" style="margin-bottom: 1rem;">
                        <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Steps Today</span>
                            <span class="stat-value">${this.formatNumber(this.fitnessData.steps)} / ${this.formatNumber(this.fitnessData.stepsGoal)}</span>
                        </div>
                        <div class="progress-container">
                            <div class="progress-bar" style="width: ${Math.min(stepsPercent, 100)}%;"></div>
                        </div>
                    </div>
                    
                    <div class="stat-item" style="margin-bottom: 1rem;">
                        <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Active Minutes</span>
                            <span class="stat-value">${this.fitnessData.activeMinutes} / ${this.fitnessData.activeGoal}</span>
                        </div>
                        <div class="progress-container">
                            <div class="progress-bar" style="width: ${Math.min(activePercent, 100)}%;"></div>
                        </div>
                    </div>
                    
                    <div class="stat-item" style="margin-bottom: 1.5rem;">
                        <div class="stat-header" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                            <span>Calories Burned</span>
                            <span class="stat-value" style="color: var(--success); font-weight: 600;">${this.fitnessData.caloriesBurned}</span>
                        </div>
                    </div>
                </div>
                
                <div class="fitness-actions" style="display: grid; gap: 0.5rem;">
                    <button class="btn btn-primary" onclick="startWorkout()">🎯 Start Workout</button>
                    <button class="btn btn-secondary" onclick="logActivity()">📝 Log Activity</button>
                </div>
            </div>
        `;
    }

    renderHealthChat() {
        return `
            <div class="card">
                <div class="card-header">
                    <span class="card-icon">🩺</span>
                    <div>
                        <h3 class="card-title">Dr. CogniFi - AI Health Assistant</h3>
                        <p class="card-subtitle">Ask me anything about your health, medications, or nutrition</p>
                    </div>
                </div>
                
                <div class="health-chat-container">
                    <div class="chat-messages" id="health-chat-messages" style="height: 350px; overflow-y: auto; padding: 1rem; border: 1px solid var(--border); border-radius: 12px; margin-bottom: 1rem; background: var(--surface);">
                        <div class="message ai" style="margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 1rem;">
                            <div class="message-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: var(--gradient-health); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">Dr</div>
                            <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px; line-height: 1.5;">
                                Hello! I'm Dr. CogniFi, your AI health assistant. I can help you with:<br><br>
                                • 💊 Medication reminders and information<br>
                                • 🍎 Nutrition advice and meal planning<br>
                                • 🏃‍♀️ Exercise recommendations<br>
                                • 🩺 General health questions<br><br>
                                How can I assist you with your health today?
                            </div>
                        </div>
                    </div>
                    
                    <div class="chat-input" style="display: flex; gap: 1rem;">
                        <input type="text" id="health-chat-input" placeholder="Ask about medications, nutrition, exercise..." style="flex: 1; padding: 1rem; border: 1px solid var(--border); border-radius: 24px; background: var(--background); color: var(--text);" onkeypress="handleHealthChatKeyPress(event)">
                        <button onclick="sendHealthMessage()" class="btn btn-primary">Send</button>
                    </div>
                </div>
            </div>
        `;
    }

    renderEmergencyContacts() {
        return `
            <div class="card emergency-card" style="background: linear-gradient(135deg, #ef4444, #dc2626); color: white; position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 6rem; opacity: 0.1;">🚨</div>
                <div style="position: relative; z-index: 2;">
                    <div class="card-header" style="margin-bottom: 1.5rem;">
                        <span style="font-size: 2rem; margin-right: 1rem;">🚨</span>
                        <div>
                            <h3 style="margin: 0; color: white;">Emergency Contacts</h3>
                            <p style="color: rgba(255,255,255,0.8); margin: 0; font-size: 0.9rem;">Quick access to help when you need it</p>
                        </div>
                    </div>
                    
                    <div class="emergency-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <button class="emergency-btn" onclick="callEmergency('911')" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.2s; font-weight: 500; text-align: center;">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">📞</div>
                            <div>Emergency: 911</div>
                        </button>
                        <button class="emergency-btn" onclick="callFamily()" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.2s; font-weight: 500; text-align: center;">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">👨‍👩‍👧‍👦</div>
                            <div>Call Family</div>
                        </button>
                        <button class="emergency-btn" onclick="callDoctor()" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.2s; font-weight: 500; text-align: center;">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">👩‍⚕️</div>
                            <div>Your Doctor</div>
                        </button>
                        <button class="emergency-btn" onclick="findNearbyHospital()" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 1rem; border-radius: 12px; cursor: pointer; transition: all 0.2s; font-weight: 500; text-align: center;">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🏥</div>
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

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .health-card {
                transition: all 0.3s ease;
            }
            
            .health-card:hover {
                transform: translateY(-4px);
                box-shadow: 0 12px 40px var(--shadow);
            }
            
            .medicine-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                margin-bottom: 0.75rem;
                background: var(--surface-2);
                border-radius: 12px;
                border-left: 4px solid var(--primary);
                transition: all 0.2s ease;
            }
            
            .medicine-item:hover {
                transform: translateX(4px);
                box-shadow: 0 4px 12px var(--shadow);
            }
            
            .medicine-item.taken {
                opacity: 0.7;
                border-left-color: var(--success);
                background: rgba(16, 185, 129, 0.1);
            }
            
            .med-info strong {
                display: block;
                margin-bottom: 0.25rem;
                font-size: 1rem;
            }
            
            .med-time {
                font-size: 0.85rem;
                color: var(--text-secondary);
            }
            
            .btn-taken {
                background: var(--success);
                color: white;
                border: none;
                padding: 0.6rem 1.2rem;
                border-radius: 20px;
                font-size: 0.85rem;
                cursor: pointer;
                font-weight: 500;
            }
            
            .btn-pending {
                background: var(--warning);
                color: white;
                border: none;
                padding: 0.6rem 1.2rem;
                border-radius: 20px;
                font-size: 0.85rem;
                cursor: pointer;
                font-weight: 500;
                animation: pulse 2s infinite;
            }
            
            .btn-pending:hover {
                background: var(--success);
                transform: scale(1.05);
            }
            
            .emergency-btn:hover {
                background: rgba(255,255,255,0.2) !important;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            }
            
            .progress-container {
                width: 100%;
                height: 8px;
                background: var(--surface-2);
                border-radius: 4px;
                overflow: hidden;
            }
            
            .progress-bar {
                height: 100%;
                background: var(--gradient-primary);
                border-radius: 4px;
                transition: width 0.3s ease;
                position: relative;
            }
            
            .progress-bar::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                bottom: 0;
                right: 0;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
                animation: shimmer 2s infinite;
            }
            
            @keyframes shimmer {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
            
            .macro-item {
                padding: 0.75rem;
                background: var(--background);
                border-radius: 8px;
                text-align: center;
            }
            
            .stat-header {
                font-weight: 500;
            }
            
            .stat-value {
                color: var(--primary);
                font-weight: 600;
            }
        `;
        document.head.appendChild(style);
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

function sendHealthMessage() {
    const input = document.getElementById('health-chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    addHealthChatMessage('user', message);
    input.value = '';
    
    // Show typing indicator
    addHealthChatMessage('ai', '<div class="spinner" style="width: 20px; height: 20px;"></div>');
    
    setTimeout(() => {
        // Remove typing indicator
        const messages = document.getElementById('health-chat-messages');
        if (messages?.lastElementChild) {
            messages.removeChild(messages.lastElementChild);
        }
        
        const aiResponse = generateHealthResponse(message);
        addHealthChatMessage('ai', aiResponse);
    }, 1500);
}

function addHealthChatMessage(sender, message) {
    const messagesContainer = document.getElementById('health-chat-messages');
    if (!messagesContainer) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}`;
    messageElement.style.marginBottom = '1rem';
    messageElement.style.display = 'flex';
    messageElement.style.alignItems = 'flex-start';
    messageElement.style.gap = '1rem';
    
    if (sender === 'user') {
        messageElement.style.flexDirection = 'row-reverse';
    }
    
    const avatar = sender === 'user' ? 'You' : 'Dr';
    const avatarBg = sender === 'user' ? 'var(--primary)' : 'var(--gradient-health)';
    
    messageElement.innerHTML = `
        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${avatarBg}; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">${avatar}</div>
        <div style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; word-wrap: break-word; line-height: 1.5; ${sender === 'user' ? 'background: var(--primary); color: white; border-bottom-right-radius: 4px;' : 'background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px;'}">${message}</div>
    `;
    
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateHealthResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    
    // Medicine-related responses
    if (msg.includes('medicine') || msg.includes('medication') || msg.includes('pill')) {
        return "I can help you manage your medications! Make sure to take them as prescribed by your doctor. Would you like me to set up reminders for specific medications? Always consult your healthcare provider before making any changes to your medication routine.";
    }
    
    // Nutrition-related responses
    if (msg.includes('food') || msg.includes('eat') || msg.includes('diet') || msg.includes('nutrition')) {
        return "Good nutrition is key to health! I recommend focusing on whole foods: plenty of vegetables, lean proteins, whole grains, and healthy fats. Would you like me to suggest a meal plan based on your health conditions? Remember to stay hydrated and limit processed foods.";
    }
    
    // Exercise-related responses
    if (msg.includes('exercise') || msg.includes('workout') || msg.includes('fitness') || msg.includes('activity')) {
        return "Regular physical activity is excellent for your health! Start with what you can do comfortably - even a 10-minute walk counts. Always consult your doctor before starting a new exercise routine, especially if you have chronic conditions. Would you like me to suggest some gentle exercises to start with?";
    }
    
    // Pain or symptoms
    if (msg.includes('pain') || msg.includes('hurt') || msg.includes('sick') || msg.includes('symptom')) {
        return "I understand you're experiencing discomfort. While I can provide general health information, any persistent or concerning symptoms should be evaluated by a healthcare professional. Please consider contacting your doctor, especially if symptoms are severe or worsening. Is this something that's been ongoing?";
    }
    
    // Blood pressure
    if (msg.includes('blood pressure') || msg.includes('hypertension')) {
        return "Blood pressure management is crucial for cardiovascular health. Regular monitoring, a low-sodium diet, regular exercise, and stress management can help. If you're on blood pressure medication, take it as prescribed and never skip doses. Have you been monitoring your blood pressure regularly?";
    }
    
    // Diabetes
    if (msg.includes('diabetes') || msg.includes('blood sugar') || msg.includes('glucose')) {
        return "Diabetes management involves consistent monitoring of blood sugar, taking medications as prescribed, following a balanced diet, and regular physical activity. Keep track of your blood glucose levels and report any concerning patterns to your doctor. Are you following a specific diabetes management plan?";
    }
    
    // General health responses
    const responses = [
        "That's a great health question! Maintaining good health involves a balance of proper nutrition, regular activity, adequate sleep, and stress management. What specific aspect of your health would you like to focus on?",
        "I'm here to help with your health journey! Remember that small, consistent changes often lead to the best long-term results. What health goals are you working toward?",
        "Health management is a team effort between you, me, and your healthcare providers. I can help with reminders, suggestions, and motivation, but always consult your doctor for medical decisions. How can I best support you today?",
        "Your health is important! I can assist with medication reminders, nutrition tips, exercise suggestions, and general wellness advice. What would be most helpful for you right now?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Make PhysicalHealth available globally
window.PhysicalHealth = PhysicalHealth;