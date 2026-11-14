// js/dashboard.js - Dashboard Component



class Dashboard {

    constructor(app) {

        this.app = app;

        this.healthMetrics = this.loadHealthMetrics();

    }



    loadHealthMetrics() {

        return {

            medicinesTaken: 2,

            totalMedicines: 3,

            stepsToday: 6847,

            stepsGoal: 10000,

            sleepHours: 7.5,

            waterGlasses: 6,

            workoutMinutes: 23

        };

    }



    render() {

        const weeklyMoodAvg = this.app.getMoodAverage(7).toFixed(1);

        const todayEntry = this.getTodaysMoodEntry();

        

        return `

            ${this.renderWelcomeHeader()}

            ${this.renderHealthOverview()}

            ${this.renderQuickActions()}

            ${this.renderRecentActivity()}

            ${this.renderDailyTip()}

        `;

    }



    renderWelcomeHeader() {
        const currentHour = new Date().getHours();
        let greeting = 'Good morning';
        if (currentHour >= 12) greeting = 'Good afternoon';
        if (currentHour >= 18) greeting = 'Good evening';

        return `
            <div class="dashboard-welcome">
                <div class="welcome-content">
                    <h1 class="welcome-title">
                        ${greeting}! 👋
                    </h1>
                    <p class="welcome-subtitle">
                        Welcome to your CogniFi Health Dashboard
                    </p>
                    <p style="margin-top: 0.5rem; opacity: 0.8; font-size: 0.95rem;">
                        ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>
            </div>
        `;
    }



    renderHealthOverview() {

        const moodAvg = this.app.getMoodAverage(7).toFixed(1);

        const stepsPercent = Math.round((this.healthMetrics.stepsToday / this.healthMetrics.stepsGoal) * 100);

        const medicinePercent = Math.round((this.healthMetrics.medicinesTaken / this.healthMetrics.totalMedicines) * 100);

        return `

            <div class="health-overview grid grid-3">

                <!-- Physical Health Card -->

                <div class="card health-summary" style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; position: relative; overflow: hidden; border: none; box-shadow: 0 10px 20px rgba(37, 99, 235, 0.3);">

                    <div style="position: absolute; top: -20px; right: -20px; font-size: 8rem; opacity: 0.1; transform: rotate(-15deg);">💪</div>

                    <div style="position: relative; z-index: 2;">

                        <div class="card-header" style="margin-bottom: 1.5rem; border-bottom: none;">

                            <span style="font-size: 2.5rem; margin-right: 1rem; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2));">💪</span>

                            <div>

                                <h3 style="margin: 0; color: white; font-weight: 700;">Physical Health</h3>

                                <p style="margin: 0; opacity: 0.9; font-size: 0.9rem;">NutriFitDoc Assistant</p>

                            </div>

                        </div>

                        

                        <div class="health-metrics" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">

                            <div style="text-align: center; background: rgba(255,255,255,0.1); padding: 0.8rem; border-radius: 12px; backdrop-filter: blur(5px);">

                                <div style="font-size: 1.5rem; font-weight: 800;">${this.healthMetrics.medicinesTaken}/${this.healthMetrics.totalMedicines}</div>

                                <div style="opacity: 0.9; font-size: 0.85rem;">Medicines Today</div>

                                <div class="progress-container" style="margin-top: 0.5rem; height: 6px; background: rgba(0,0,0,0.2);">

                                    <div class="progress-bar" style="width: ${medicinePercent}%; background: white;"></div>

                                </div>

                            </div>

                            <div style="text-align: center; background: rgba(255,255,255,0.1); padding: 0.8rem; border-radius: 12px; backdrop-filter: blur(5px);">

                                <div style="font-size: 1.5rem; font-weight: 800;">${this.formatNumber(this.healthMetrics.stepsToday)}</div>

                                <div style="opacity: 0.9; font-size: 0.85rem;">Steps Today</div>

                                <div class="progress-container" style="margin-top: 0.5rem; height: 6px; background: rgba(0,0,0,0.2);">

                                    <div class="progress-bar" style="width: ${Math.min(stepsPercent, 100)}%; background: white;"></div>

                                </div>

                            </div>

                        </div>

                        

                        <button onclick="loadPage('physical-wellness')" class="btn btn-block" style="background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.3); backdrop-filter: blur(5px); font-weight: 600; transition: all 0.2s;">

                            View Physical Health →

                        </button>

                    </div>

                </div>



                <!-- Mental Health Card -->

                <div class="card health-summary" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); color: white; position: relative; overflow: hidden; border: none; box-shadow: 0 10px 20px rgba(124, 58, 237, 0.3);">

                    <div style="position: absolute; top: -20px; right: -20px; font-size: 8rem; opacity: 0.1; transform: rotate(15deg);">🧠</div>

                    <div style="position: relative; z-index: 2;">

                        <div class="card-header" style="margin-bottom: 1.5rem; border-bottom: none;">

                            <span style="font-size: 2.5rem; margin-right: 1rem; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2));">🧠</span>

                            <div>

                                <h3 style="margin: 0; color: white; font-weight: 700;">Mental Health</h3>

                                <p style="margin: 0; opacity: 0.9; font-size: 0.9rem;">AI Wellness Support</p>

                            </div>

                        </div>

                        

                        <div class="mental-metrics" style="text-align: center; margin-bottom: 1.5rem; background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 12px; backdrop-filter: blur(5px);">
                            <div style="font-size: 2.5rem; font-weight: 800; margin-bottom: 0.2rem;">${moodAvg}</div>
                            <div style="opacity: 0.9; font-size: 0.9rem;">Weekly Mood Average</div>
                            <div style="margin-top: 0.5rem; font-weight: 600; background: rgba(0,0,0,0.2); display: inline-block; padding: 0.2rem 0.8rem; border-radius: 20px;">
                                ${this.renderMoodTrend(moodAvg)}
                            </div>
                            <div id="dashboard-ai-status" style="margin-top: 1rem; padding-top: 0.8rem; border-top: 1px solid rgba(255,255,255,0.2); text-align: left;">
                                <small style="display: block; opacity: 0.8;">AI Companion</small>
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.25rem;">
                                    <span class="spinner" style="width: 12px; height: 12px; border-width: 2px; border-color: white; border-right-color: transparent;"></span>
                                    <span style="font-size: 0.9rem; font-weight: 500;">Initializing...</span>
                                </div>
                            </div>
                        </div>

                        

                        <button onclick="loadPage('mental-wellness')" class="btn btn-block" style="background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.3); backdrop-filter: blur(5px); font-weight: 600; transition: all 0.2s;">

                            View Mental Health →

                        </button>

                    </div>

                </div>



                <!-- Quick Mood Check -->

                <div class="card" style="background: rgba(255,255,255,0.8); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.6);">

                    <div class="card-header">

                        <span class="card-icon" style="font-size: 2.5rem;">😊</span>

                        <div>

                            <h3 class="card-title">Quick Mood Check</h3>

                            <p class="card-subtitle">How are you feeling right now?</p>

                        </div>

                    </div>

                    

                    <div class="mood-selector" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; margin-bottom: 1rem;">

                        ${this.renderQuickMoodOptions()}

                    </div>

                    

                    <textarea id="mood-note" placeholder="What's on your mind? (optional)" class="textarea-field" style="margin-top: 1rem; min-height: 80px; background: rgba(255,255,255,0.5); border: 1px solid rgba(0,0,0,0.1);"></textarea>

                </div>

            </div>

        `;

    }



    renderMoodTrend(average) {

        if (average >= 4) return '<span style="color: #4ade80;">📈 Trending up</span>';

        if (average >= 3) return '<span style="color: #fbbf24;">➡️ Steady</span>';

        return '<span style="color: #f87171;">📉 Need support</span>';

    }



    renderQuickMoodOptions() {

        const moods = [

            { value: 1, emoji: '😢', label: 'Poor' },

            { value: 2, emoji: '😔', label: 'Low' },

            { value: 3, emoji: '😐', label: 'Okay' },

            { value: 4, emoji: '😊', label: 'Good' },

            { value: 5, emoji: '😄', label: 'Great' }

        ];



        const todayEntry = this.getTodaysMoodEntry();

        

        return moods.map(mood => `

            <div class="mood-option ${todayEntry?.mood === mood.value ? 'selected' : ''}" 

                 onclick="logMood(${mood.value})" 

                 data-mood="${mood.value}" 

                 style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.2s;">

                <div style="font-size: 1.5rem; margin-bottom: 0.25rem;">${mood.emoji}</div>

                <div style="font-size: 0.8rem; font-weight: 500;">${mood.label}</div>

            </div>

        `).join('');

    }



    renderQuickActions() {

        return `

            <div class="card">

                <h3>Quick Actions</h3>

                <div class="grid grid-4">

                    <button class="action-btn" onclick="loadPage('physical-wellness')" style="padding: 1.5rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">

                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">💊</div>

                        <div style="font-weight: 600; margin-bottom: 0.25rem;">Medicine Tracker</div>

                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Check reminders & log medicines</div>

                    </button>

                    

                    <button class="action-btn" onclick="startBreathingExercise()" style="padding: 1.5rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">

                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🫁</div>

                        <div style="font-weight: 600; margin-bottom: 0.25rem;">Breathing Exercise</div>

                        <div style="color: var(--text-secondary); font-size: 0.85rem;">4-7-8 breathing technique</div>

                    </button>

                    

                    <button class="action-btn" onclick="loadPage('mental-wellness')" style="padding: 1.5rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">

                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">💬</div>

                        <div style="font-weight: 600; margin-bottom: 0.25rem;">AI Support Chat</div>

                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Talk to your wellness companion</div>

                    </button>

                    

                    <button class="action-btn" onclick="loadPage('analytics')" style="padding: 1.5rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.2s; text-align: left;">

                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📊</div>

                        <div style="font-weight: 600; margin-bottom: 0.25rem;">View Analytics</div>

                        <div style="color: var(--text-secondary); font-size: 0.85rem;">Track your progress & trends</div>

                    </button>

                </div>

            </div>

        `;

    }



    renderRecentActivity() {

        const activities = this.getRecentActivities();

        

        return `

            <div class="card">

                <h3>Recent Activity</h3>

                <div class="activity-timeline">

                    ${activities.map(activity => `

                        <div class="activity-item" style="display: flex; align-items: center; padding: 1rem; margin-bottom: 0.5rem; background: var(--surface-2); border-radius: 12px; border-left: 4px solid ${activity.color};">

                            <div style="font-size: 1.5rem; margin-right: 1rem;">${activity.icon}</div>

                            <div style="flex: 1;">

                                <div style="font-weight: 600; margin-bottom: 0.25rem;">${activity.title}</div>

                                <div style="color: var(--text-secondary); font-size: 0.85rem;">${activity.description}</div>

                            </div>

                            <div style="color: var(--text-secondary); font-size: 0.8rem;">${activity.time}</div>

                        </div>

                    `).join('')}

                </div>

                

                <button onclick="loadPage('analytics')" class="btn btn-secondary" style="width: 100%; margin-top: 1rem;">

                    View All Activity

                </button>

            </div>

        `;

    }



    renderDailyTip() {

        const tip = this.getDailyTip();

        

        return `

            <div class="card daily-tip" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; position: relative; overflow: hidden;">

                <div style="position: absolute; top: 0; right: 0; font-size: 6rem; opacity: 0.1;">💡</div>

                <div style="position: relative; z-index: 2;">

                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">

                        <h3 style="margin: 0; color: white;">💡 Daily Wellness Tip</h3>

                        <button onclick="refreshDailyTip()" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 0.5rem; border-radius: 50%; cursor: pointer; font-size: 1rem;">🔄</button>

                    </div>

                    <p id="daily-tip-content" style="margin: 0; font-size: 1.1rem; line-height: 1.6;">${tip}</p>

                </div>

            </div>

        `;

    }



    getTodaysMoodEntry() {

        const today = new Date().toISOString().split('T')[0];

        return this.app.moodData.find(entry => entry.date === today);

    }



    getRecentActivities() {

        return [

            {

                icon: '😊',

                title: 'Mood Logged',

                description: 'Feeling good today (4/5)',

                time: '2 hours ago',

                color: '#6366f1'

            },

            {

                icon: '💊',

                title: 'Medicine Taken',

                description: 'Metformin 500mg taken',

                time: '4 hours ago',

                color: '#10b981'

            },

            {

                icon: '🚶‍♀️',

                title: 'Steps Goal',

                description: '6,847 steps completed',

                time: '6 hours ago',

                color: '#f59e0b'

            },

            {

                icon: '🧘‍♀️',

                title: 'Meditation',

                description: '5-minute mindfulness session',

                time: '1 day ago',

                color: '#8b5cf6'

            }

        ];

    }



    getDailyTip() {

        const tips = [

            "Start your day with a glass of water to kickstart your metabolism and hydrate your body.",

            "Take a 5-minute walk after meals to help with digestion and blood sugar control.",

            "Practice the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds.",

            "Set a consistent sleep schedule - your body loves routine for better rest quality.",

            "Take three deep breaths when you feel stressed. It activates your body's relaxation response.",

            "Keep a gratitude journal - write down three things you're thankful for each day.",

            "Stay hydrated! Aim for 8 glasses of water throughout the day.",

            "Practice saying 'no' to commitments that don't align with your wellbeing.",

            "Connect with a friend or family member today - social support is vital for mental health.",

            "Spend at least 10 minutes in natural sunlight to boost your vitamin D and mood."

        ];

        

        // Use date as seed for consistent daily tip

        const today = new Date();

        const seed = today.getFullYear() + today.getMonth() + today.getDate();

        return tips[seed % tips.length];

    }



    formatNumber(num) {

        if (num >= 1000) {

            return (num / 1000).toFixed(1) + 'k';

        }

        return num.toString();

    }



    initialize() {
        // Styles are now handled by external CSS files
        this.setupEventListeners();
        this.updateMoodIndicator();
        this.updateAIStatus();
    }

    async updateAIStatus() {
        const aiStatus = document.getElementById('dashboard-ai-status');
        if (!aiStatus) return;

        // Wait a moment for AI to initialize if needed
        if (!window.moodAI) {
            setTimeout(() => this.updateAIStatus(), 500);
            return;
        }

        if (window.moodAI.ready && Object.keys(window.moodAI.vocab).length > 0) {
            aiStatus.innerHTML = `
                <small style="display: block; opacity: 0.8;">AI Companion</small>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 0.25rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.2rem;">🤖</span>
                        <span style="font-size: 0.9rem; font-weight: 500;">Active</span>
                    </div>
                    <span style="font-size: 0.7rem; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 10px;">Trained</span>
                </div>
            `;
        } else {
            aiStatus.innerHTML = `
                <small style="display: block; opacity: 0.8;">AI Companion</small>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 0.25rem;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span style="font-size: 1.2rem;">🤖</span>
                        <span style="font-size: 0.9rem; font-weight: 500;">Learning</span>
                    </div>
                    <span style="font-size: 0.7rem; background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 10px;">Needs Data</span>
                </div>
            `;
        }
    }



    addStyles() {

        const style = document.createElement('style');

        style.textContent = `

            .health-summary {

                transform: translateY(0);

                transition: all 0.3s ease;

            }

            

            .health-summary:hover {

                transform: translateY(-8px);

                box-shadow: 0 12px 40px var(--shadow);

            }

            

            .mood-option:hover {

                border-color: var(--primary) !important;

                background: var(--primary) !important;

                color: white !important;

                transform: translateY(-2px);

            }

            

            .mood-option.selected {

                border-color: var(--primary) !important;

                background: var(--primary) !important;

                color: white !important;

            }

            

            .action-btn:hover {

                background: var(--primary) !important;

                color: white !important;

                transform: translateY(-4px);

                box-shadow: 0 8px 24px var(--shadow);

            }

            

            .action-btn:hover div {

                color: rgba(255, 255, 255, 0.9) !important;

            }

            

            .activity-item {

                transition: all 0.2s ease;

            }

            

            .activity-item:hover {

                transform: translateX(8px);

                box-shadow: 0 4px 12px var(--shadow);

            }

            

            .daily-tip {

                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;

            }

            

            @keyframes tipGlow {

                0%, 100% { opacity: 1; }

                50% { opacity: 0.8; }

            }

            

            .daily-tip {

                animation: tipGlow 3s ease-in-out infinite;

            }

        `;

        document.head.appendChild(style);

    }



    setupEventListeners() {

        // Add any dashboard-specific event listeners here

    }



    updateMoodIndicator() {

        const todayEntry = this.getTodaysMoodEntry();

        if (todayEntry) {

            this.app.updateMoodIndicator(todayEntry.mood);

        }

    }

}



// Global functions for dashboard interactions

function refreshDailyTip() {

    const tips = [

        "Remember to take breaks every hour - your mind and body will thank you!",

        "Try eating the rainbow today - colorful fruits and vegetables provide diverse nutrients.",

        "Practice mindful eating: chew slowly and savor each bite.",

        "Set boundaries with technology - consider a digital detox hour before bed.",

        "Laugh today! Laughter releases endorphins and reduces stress hormones.",

        "Do something kind for someone else - acts of kindness boost your own wellbeing too."

    ];

    

    const randomTip = tips[Math.floor(Math.random() * tips.length)];

    const tipContent = document.getElementById('daily-tip-content');

    

    if (tipContent) {

        tipContent.style.opacity = '0';

        setTimeout(() => {

            tipContent.textContent = randomTip;

            tipContent.style.opacity = '1';

        }, 300);

    }

}



function startBreathingExercise() {

    if (window.app) {

        const content = `

            <div style="text-align: center; padding: 2rem;">

                <div id="breathing-circle" style="width: 150px; height: 150px; border: 4px solid var(--primary); border-radius: 50%; margin: 2rem auto; display: flex; align-items: center; justify-content: center; transition: all 4s ease-in-out; background: radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent 70%);">

                    <div id="breathing-text" style="font-size: 1.2rem; font-weight: bold; color: var(--primary);">Ready</div>

                </div>

                <div style="margin-top: 2rem;">

                    <button onclick="startBreathing()" class="btn btn-primary">Start</button>

                    <button onclick="stopBreathing()" class="btn btn-secondary" style="margin-left: 1rem;">Stop</button>

                </div>

                <p style="margin-top: 1rem; color: var(--text-secondary);">Breathe in for 4, hold for 7, out for 8</p>

            </div>

        `;

        

        window.app.createModal('Breathing Exercise', content);

    }

}



// Make Dashboard available globally

window.Dashboard = Dashboard;