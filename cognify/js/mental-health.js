// js/mental-health.js - Mental Health Support Component

class MentalHealth {
    constructor(app) {
        this.app = app;
        this.chatHistory = [];
        this.wellnessTools = this.loadWellnessTools();
        this.breathingInterval = null;
        this.breathingTimer = null;
        this.meditationTimer = null;
        this.meditationInterval = null;
        
        // Expose instance globally for event handlers
        window.mentalHealth = this;
        
        console.log('MentalHealth class initialized');
    }

    loadWellnessTools() {
        return {
            breathingExercises: [
                { name: '4-7-8 Breathing', inhale: 4, hold: 7, exhale: 8 },
                { name: 'Box Breathing', inhale: 4, hold: 4, exhale: 4, pause: 4 },
                { name: 'Simple Deep Breathing', inhale: 6, hold: 2, exhale: 8 }
            ],
            affirmations: [
                "I am capable of handling whatever comes my way today.",
                "I choose to focus on what I can control and let go of what I cannot.",
                "I am worthy of love, respect, and happiness.",
                "Every challenge I face is an opportunity to grow stronger.",
                "I trust in my ability to make good decisions for myself.",
                "I am resilient, and I can overcome any obstacle.",
                "I deserve to take care of my mental and physical health.",
                "I am enough, exactly as I am in this moment.",
                "I am learning to be patient with myself as I grow.",
                "I have the power to create positive change in my life."
            ],
            copingStrategies: [
                {
                    name: '5-4-3-2-1 Grounding',
                    description: 'Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste'
                },
                {
                    name: 'Progressive Muscle Relaxation',
                    description: 'Tense and relax each muscle group from toes to head, 5 seconds each'
                },
                {
                    name: 'Mindful Breathing',
                    description: 'Focus solely on your breath, counting each inhale and exhale'
                }
            ],
            meditationGuidance: [
                "Find a comfortable position and gently close your eyes...",
                "Notice your breath flowing naturally, without trying to change it...",
                "If your mind wanders, gently bring your attention back to your breath...",
                "Feel the sensation of air entering and leaving your body...",
                "Allow yourself to be present in this moment...",
                "Release any tension you're holding in your body...",
                "Continue breathing deeply and naturally...",
                "You're doing wonderfully, just continue to breathe..."
            ]
        };
    }

    render() {
        console.log('Rendering MentalHealth component');
        try {
            return `
                ${this.renderHeader()}
                ${this.renderMentalHealthGrid()}
                ${this.renderMentalHealthChat()}
                ${this.renderCrisisResources()}
            `;
        } catch (error) {
            console.error('Error rendering MentalHealth:', error);
            return `<div class="card"><h3>Error Loading Mental Health</h3><p>Please refresh the page. Error: ${error.message}</p></div>`;
        }
    }

    renderHeader() {
        const todayMood = this.getTodaysMood();
        const weeklyAvg = this.app.getMoodAverage ? this.app.getMoodAverage(7) : 0;
        
        return `
            <div class="mental-hero">
                <h2 style="margin-bottom: 0.5rem; font-size: 2.5rem; font-weight: 800;">🧠 Mental Health Assistant</h2>
                <p style="opacity: 0.9; font-size: 1.2rem; max-width: 600px;">Your compassionate AI companion for mental wellness. Track your mood, practice mindfulness, and grow.</p>
            </div>
            
            <div class="metrics-container">
                <div class="metric-card">
                    <div class="metric-icon">📊</div>
                    <div class="metric-value">${weeklyAvg.toFixed(1)}/5</div>
                    <div class="metric-label">Weekly Average</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">${todayMood ? this.getMoodEmoji(todayMood.mood) : '😐'}</div>
                    <div class="metric-value" style="font-size: 1.5rem;">${todayMood ? this.getMoodText(todayMood.mood) : 'Not Logged'}</div>
                    <div class="metric-label">Today's Mood</div>
                </div>
                <div class="metric-card">
                    <div class="metric-icon">🔥</div>
                    <div class="metric-value">${this.app.calculateStreak ? this.app.calculateStreak(this.app.moodData) : 0}</div>
                    <div class="metric-label">Day Streak</div>
                </div>
            </div>
        `;
    }

    renderMentalHealthGrid() {
        return `
            <div class="mental-health-grid grid grid-3">
                ${this.renderMoodCheckIn()}
                ${this.renderWellnessTools()}
                ${this.renderDailyWellness()}
            </div>
        `;
    }

    renderMoodCheckIn() {
        const todayMood = this.getTodaysMood();
        
        return `
            <div class="card">
                <div class="card-header">
                    <span class="card-icon">😊</span>
                    <div>
                        <h3 class="card-title">Daily Mood Check-in</h3>
                        <p class="card-subtitle">How are you feeling today?</p>
                    </div>
                </div>
                
                <div class="mood-selector">
                    <div class="mood-option ${todayMood?.mood === 1 ? 'selected' : ''}" onclick="logMood(1)" data-mood="1">
                        <div class="mood-emoji">😢</div>
                        <div class="mood-label">Poor</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 2 ? 'selected' : ''}" onclick="logMood(2)" data-mood="2">
                        <div class="mood-emoji">😔</div>
                        <div class="mood-label">Low</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 3 ? 'selected' : ''}" onclick="logMood(3)" data-mood="3">
                        <div class="mood-emoji">😐</div>
                        <div class="mood-label">Okay</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 4 ? 'selected' : ''}" onclick="logMood(4)" data-mood="4">
                        <div class="mood-emoji">😊</div>
                        <div class="mood-label">Good</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 5 ? 'selected' : ''}" onclick="logMood(5)" data-mood="5">
                        <div class="mood-emoji">😄</div>
                        <div class="mood-label">Great</div>
                    </div>
                </div>
                
                <textarea id="mood-note" 
                    placeholder="What's on your mind? Type here to get AI mood prediction..." 
                    class="form-control"
                    style="min-height: 100px; margin-bottom: 1rem;"
                    oninput="handleMoodInput(this.value)"></textarea>
                
                <div id="ai-mood-prediction" style="margin-top: 0.5rem; min-height: 20px;"></div>
                
                ${todayMood ? `
                    <div class="mood-logged" style="margin-top: 1rem; padding: 1rem; background: var(--success); color: white; border-radius: 8px; text-align: center;">
                        ✅ Mood logged for today: ${this.getMoodText(todayMood.mood)}
                    </div>
                ` : ''}
            </div>
        `;
    }

    renderWellnessTools() {
        return `
            <div class="card" style="background: transparent; box-shadow: none; padding: 0;">
                <h3 class="card-title" style="margin-bottom: 1rem; padding-left: 0.5rem;">Wellness Tools</h3>
                <div class="tools-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <button class="tool-btn" onclick="trainPersonalAI()" style="padding: 1.5rem; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; border: none; border-radius: 16px; cursor: pointer; text-align: left; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 2.5rem;">🧠</span>
                            <div>
                                <div style="font-weight: 700; margin-bottom: 0.25rem; font-size: 1.1rem; color: white;">Train Mood AI</div>
                                <div style="color: rgba(255,255,255,0.9); font-size: 0.85rem;">Personalize your model</div>
                            </div>
                        </div>
                    </button>

                    <button class="tool-btn" onclick="startBreathingExercise()" style="padding: 1.5rem; background: rgba(255,255,255,0.6); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.3); border-radius: 16px; cursor: pointer; text-align: left; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 2.5rem;">🌬️</span>
                            <div>
                                <div style="font-weight: 700; margin-bottom: 0.25rem; font-size: 1.1rem;">Breathing</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">4-7-8 technique</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="startMeditation()" style="padding: 1.5rem; background: rgba(255,255,255,0.6); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.3); border-radius: 16px; cursor: pointer; text-align: left; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 2.5rem;">🧘‍♀️</span>
                            <div>
                                <div style="font-weight: 700; margin-bottom: 0.25rem; font-size: 1.1rem;">Meditation</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">5-min mindfulness</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="showGratitudePrompt()" style="padding: 1.5rem; background: rgba(255,255,255,0.6); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.3); border-radius: 16px; cursor: pointer; text-align: left; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 2.5rem;">🙏</span>
                            <div>
                                <div style="font-weight: 700; margin-bottom: 0.25rem; font-size: 1.1rem;">Gratitude</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">Daily journal</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="showCopingStrategies()" style="padding: 1.5rem; background: rgba(255,255,255,0.6); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.3); border-radius: 16px; cursor: pointer; text-align: left; transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                            <span style="font-size: 2.5rem;">🎯</span>
                            <div>
                                <div style="font-weight: 700; margin-bottom: 0.25rem; font-size: 1.1rem;">Coping</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">Grounding tools</div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        `;
    }

    renderDailyWellness() {
        return `
            <div class="card daily-wellness" style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%); backdrop-filter: blur(10px); color: white; position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,0.2);">
                <div style="position: absolute; top: -20px; right: -20px; font-size: 8rem; opacity: 0.15; transform: rotate(15deg);">🌟</div>
                <div style="position: relative; z-index: 2;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
                        <span style="font-size: 1.5rem;">✨</span>
                        <h3 style="margin: 0; color: white; font-weight: 700;">Daily Affirmation</h3>
                    </div>
                    
                    <div style="background: rgba(255,255,255,0.15); padding: 2rem; border-radius: 16px; margin-bottom: 1.5rem; backdrop-filter: blur(5px); border: 1px solid rgba(255,255,255,0.1);">
                        <div style="font-size: 1.4rem; font-style: italic; line-height: 1.6; text-align: center; font-weight: 500;" id="daily-affirmation">
                            "${this.getDailyAffirmation()}"
                        </div>
                    </div>
                    
                    <div style="text-align: center;">
                        <button onclick="generateNewAffirmation()" style="background: white; color: var(--primary); padding: 0.8rem 2rem; border-radius: 50px; cursor: pointer; font-weight: 600; border: none; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: transform 0.2s;">
                            🔄 New Affirmation
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderMentalHealthChat() {
        return `
            <div class="chat-container">
                <div class="card-header" style="padding: 1.5rem; background: rgba(255,255,255,0.5); border-bottom: 1px solid var(--border);">
                    <span class="card-icon">💬</span>
                    <div>
                        <h3 class="card-title">Mental Health Support Chat</h3>
                        <p class="card-subtitle">Talk to your compassionate AI companion</p>
                    </div>
                </div>
                
                <div class="chat-messages" id="mental-chat-messages">
                    <div class="message bot">
                        Hello! I'm here to support you on your mental health journey. I'm trained to listen without judgment and help you work through your thoughts and feelings. Whether you're feeling stressed, anxious, sad, or just need someone to talk to, I'm here for you.<br><br>
                        How are you feeling today? What's on your mind?
                    </div>
                </div>
                
                <div class="chat-input-area">
                    <input type="text" id="mental-chat-input" placeholder="Share your thoughts and feelings..." class="chat-input" onkeypress="handleMentalChatKeyPress(event)">
                    <button onclick="sendMentalMessage()" class="send-btn">➤</button>
                </div>
            </div>
        `;
    }

    renderCrisisResources() {
        return `
            <div class="card crisis-resources" style="background: linear-gradient(135deg, #fef2f2 0%, #fff1f2 100%); border: 1px solid #fecaca; position: relative; overflow: hidden;">
                <div style="position: absolute; top: -20px; right: -20px; font-size: 8rem; opacity: 0.05; color: var(--danger); transform: rotate(-15deg);">🆘</div>
                <div style="position: relative; z-index: 2;">
                    <div class="card-header" style="margin-bottom: 1.5rem; border-bottom: none; padding-bottom: 0;">
                        <span style="font-size: 2rem; margin-right: 1rem;">🆘</span>
                        <div>
                            <h3 style="margin: 0; color: var(--danger); font-weight: 700;">Crisis Support</h3>
                            <p style="color: #991b1b; margin: 0; font-size: 0.95rem;">Immediate help when you need it most</p>
                        </div>
                    </div>
                    
                    <div class="crisis-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        <div class="crisis-item" style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #fee2e2; text-align: center; box-shadow: 0 4px 6px rgba(239, 68, 68, 0.05);">
                            <h4 style="color: var(--danger); margin-bottom: 0.5rem; font-size: 1.1rem; font-weight: 700;">National Suicide Prevention Lifeline</h4>
                            <p style="font-weight: 800; font-size: 2rem; color: var(--danger); margin: 0.5rem 0;">988</p>
                            <p style="color: #6b7280; font-size: 0.9rem; margin-bottom: 1rem;">24/7 crisis support & suicide prevention</p>
                            <button onclick="callCrisisLine('988')" style="width: 100%; background: var(--danger); color: white; border: none; padding: 0.8rem 1rem; border-radius: 12px; cursor: pointer; font-size: 1rem; font-weight: 600; transition: all 0.2s; box-shadow: 0 4px 10px rgba(239, 68, 68, 0.3);">Call Now</button>
                        </div>
                        
                        <div class="crisis-item" style="padding: 1.5rem; background: white; border-radius: 16px; border: 1px solid #fee2e2; text-align: center; box-shadow: 0 4px 6px rgba(239, 68, 68, 0.05);">
                            <h4 style="color: var(--danger); margin-bottom: 0.5rem; font-size: 1.1rem; font-weight: 700;">Crisis Text Line</h4>
                            <p style="font-weight: 800; font-size: 1.5rem; color: var(--danger); margin: 0.5rem 0;">Text HOME to 741741</p>
                            <p style="color: #6b7280; font-size: 0.9rem; margin-bottom: 1rem;">Free 24/7 text support for crisis situations</p>
                            <button onclick="textCrisisLine()" style="width: 100%; background: white; color: var(--danger); border: 2px solid var(--danger); padding: 0.8rem 1rem; border-radius: 12px; cursor: pointer; font-size: 1rem; font-weight: 600; transition: all 0.2s;">Text Now</button>
                        </div>
                    </div>
                    
                    <div style="margin-top: 1.5rem; padding: 1.5rem; background: rgba(254, 242, 242, 0.8); border-radius: 12px; border-left: 4px solid var(--danger);">
                        <p style="color: #7f1d1d; font-size: 0.95rem; margin: 0; font-weight: 500; line-height: 1.6;">
                            If you're having thoughts of suicide or are in immediate danger, please reach out for help immediately. You are not alone, and there are people who want to support you.
                        </p>
                    </div>
                </div>
            </div>
        `;
    }

    initialize() {
        try {
            console.log('Initializing MentalHealth features...');
            this.addStyles();
            this.focusChatInput();
            this.updateMoodIndicator();
            console.log('MentalHealth initialized successfully');
        } catch (error) {
            console.error('Error initializing MentalHealth:', error);
        }
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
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
            
            .tool-btn:hover {
                background: var(--primary) !important;
                color: white !important;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px var(--shadow);
            }
            
            .tool-btn:hover div {
                color: rgba(255, 255, 255, 0.9) !important;
            }
            
            .crisis-item {
                transition: all 0.2s ease;
            }
            
            .crisis-item:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(220, 38, 38, 0.2);
            }
            
            .daily-wellness {
                animation: gentleGlow 4s ease-in-out infinite alternate;
            }
            
            @keyframes gentleGlow {
                0% { box-shadow: 0 4px 20px var(--shadow); }
                100% { box-shadow: 0 8px 40px rgba(102, 126, 234, 0.4); }
            }
            
            .mood-logged {
                animation: slideInUp 0.5s ease-out;
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .breathing-animation {
                transition: transform 4s ease-in-out;
            }
            
            .breathing-animation.inhale {
                transform: scale(1.3);
            }
            
            .breathing-animation.exhale {
                transform: scale(0.8);
            }

            @keyframes pulse {
                0%, 100% { opacity: 0.3; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    focusChatInput() {
        setTimeout(() => {
            const input = document.getElementById('mental-chat-input');
            if (input) input.focus();
        }, 100);
    }

    updateMoodIndicator() {
        const todayMood = this.getTodaysMood();
        if (todayMood && this.app.updateMoodIndicator) {
            this.app.updateMoodIndicator(todayMood.mood);
        }
    }

    getTodaysMood() {
        try {
            const today = new Date().toISOString().split('T')[0];
            return this.app.moodData ? this.app.moodData.find(entry => entry.date === today) : null;
        } catch (error) {
            console.error('Error getting today\'s mood:', error);
            return null;
        }
    }

    getMoodEmoji(mood) {
        const moods = { 1: '😢', 2: '😔', 3: '😐', 4: '😊', 5: '😄' };
        return moods[mood] || '😐';
    }

    getMoodText(mood) {
        const moods = {
            1: 'Poor 😢', 2: 'Low 😔', 3: 'Okay 😐', 
            4: 'Good 😊', 5: 'Great 😄'
        };
        return moods[mood] || 'Unknown';
    }

    getDailyAffirmation() {
        // Use date as seed for consistent daily affirmation
        const today = new Date();
        const seed = today.getFullYear() + today.getMonth() + today.getDate();
        return this.wellnessTools.affirmations[seed % this.wellnessTools.affirmations.length];
    }

    generateNewAffirmation() {
        const randomAffirmation = this.wellnessTools.affirmations[
            Math.floor(Math.random() * this.wellnessTools.affirmations.length)
        ];
        
        const element = document.getElementById('daily-affirmation');
        if (element) {
            element.style.opacity = '0';
            setTimeout(() => {
                element.textContent = `"${randomAffirmation}"`;
                element.style.opacity = '1';
            }, 300);
        }
    }

    // AI Prediction Handler
    async handleMoodInput(text) {
        if (!window.moodAI) return;
        
        // Clear previous timeout
        if (this.predictTimeout) clearTimeout(this.predictTimeout);
        
        const container = document.getElementById('ai-mood-prediction');
        if (!container) return;

        // Reset if empty
        if (!text || text.length < 3) {
            container.innerHTML = '';
            return;
        }

        // Debounce prediction
        this.predictTimeout = setTimeout(async () => {
            container.innerHTML = '<span style="color: var(--text-secondary); font-size: 0.9rem;"><i>AI is analyzing your mood...</i></span>';
            
            const predictedScore = await window.moodAI.predict(text);
            
            if (predictedScore !== null) {
                const roundedScore = Math.round(predictedScore);
                const emoji = this.getMoodEmoji(roundedScore);
                const moodText = this.getMoodText(roundedScore).split(' ')[0];
                
                container.innerHTML = `
                    <div style="background: var(--surface-2); padding: 0.8rem; border-radius: 8px; margin-top: 0.5rem; border-left: 3px solid var(--primary); display: flex; align-items: center; justify-content: space-between;">
                        <div>
                            <span style="font-weight: 600; color: var(--primary);">AI Suggestion:</span>
                            <span style="margin-left: 0.5rem;">Based on your words, you seem <b>${moodText}</b> ${emoji}</span>
                        </div>
                        <button onclick="logMood(${roundedScore})" style="background: var(--primary); color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">
                            Log this Mood
                        </button>
                    </div>
                `;
            } else {
                container.innerHTML = '';
            }
        }, 800);
    }
}

// Global functions for mental health interactions
function generateNewAffirmation() {
    if (window.app?.currentPage === 'mental-wellness' && window.mentalHealth) {
        window.mentalHealth.generateNewAffirmation();
    }
}

function startBreathingExercise() {
    if (window.app) {
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div id="breathing-circle" class="breathing-animation" style="width: 180px; height: 180px; border: 4px solid var(--primary); border-radius: 50%; margin: 2rem auto; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent 70%); position: relative;">
                    <div id="breathing-text" style="font-size: 1.3rem; font-weight: bold; color: var(--primary);">Ready</div>
                    <div id="breathing-countdown" style="font-size: 2rem; font-weight: bold; color: var(--primary); margin-top: 0.5rem;"></div>
                </div>
                
                <div id="breathing-progress" style="margin: 1rem 0;">
                    <div style="background: var(--surface-2); border-radius: 10px; overflow: hidden; height: 8px; margin-bottom: 0.5rem;">
                        <div id="progress-bar" style="background: var(--primary); height: 100%; width: 0%; transition: width 0.1s linear;"></div>
                    </div>
                    <div id="phase-info" style="color: var(--text-secondary); font-size: 0.9rem;">Click Start to begin the breathing exercise</div>
                </div>
                
                <div style="display: flex; justify-content: center; gap: 1rem;">
                    <button id="start-breathing-btn" onclick="runBreathingCycle()" class="btn btn-primary">Start Exercise</button>
                    <button onclick="document.querySelector('.modal-close').click()" class="btn btn-secondary">Close</button>
                </div>
            </div>
        `;
        
        window.app.createModal('4-7-8 Breathing Exercise', content);
    }
}

function runBreathingCycle() {
    const btn = document.getElementById('start-breathing-btn');
    if (btn) btn.style.display = 'none';
    
    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    const countdown = document.getElementById('breathing-countdown');
    const phaseInfo = document.getElementById('phase-info');
    
    let cycles = 0;
    const maxCycles = 4;
    
    function breathe() {
        if (cycles >= maxCycles) {
            text.textContent = "Complete!";
            countdown.textContent = "🎉";
            phaseInfo.textContent = "Great job! Take a moment to feel the relaxation.";
            circle.classList.remove('inhale', 'exhale');
            setTimeout(() => {
                document.querySelector('.modal-close').click();
            }, 2000);
            return;
        }
        
        // Inhale (4s)
        text.textContent = "Inhale";
        phaseInfo.textContent = "Breathe in deeply through your nose...";
        circle.classList.add('inhale');
        circle.classList.remove('exhale');
        let count = 1;
        countdown.textContent = count;
        
        const inhaleTimer = setInterval(() => {
            count++;
            if (count <= 4) countdown.textContent = count;
            else {
                clearInterval(inhaleTimer);
                
                // Hold (7s)
                text.textContent = "Hold";
                phaseInfo.textContent = "Hold your breath...";
                count = 1;
                countdown.textContent = count;
                
                const holdTimer = setInterval(() => {
                    count++;
                    if (count <= 7) countdown.textContent = count;
                    else {
                        clearInterval(holdTimer);
                        
                        // Exhale (8s)
                        text.textContent = "Exhale";
                        phaseInfo.textContent = "Exhale slowly through your mouth...";
                        circle.classList.remove('inhale');
                        circle.classList.add('exhale');
                        count = 1;
                        countdown.textContent = count;
                        
                        const exhaleTimer = setInterval(() => {
                            count++;
                            if (count <= 8) countdown.textContent = count;
                            else {
                                clearInterval(exhaleTimer);
                                cycles++;
                                breathe();
                            }
                        }, 1000);
                    }
                }, 1000);
            }
        }, 1000);
    }
    
    breathe();
}

function startMeditation() {
    if (window.app) {
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🧘‍♀️</div>
                <p style="margin-bottom: 2rem; color: var(--text-secondary);">
                    Find a quiet space and sit comfortably. We'll guide you through a 5-minute mindfulness session.
                </p>
                <div style="display: flex; justify-content: center; gap: 1rem;">
                    <button onclick="window.open('https://www.youtube.com/watch?v=inpok4MKVLM', '_blank')" class="btn btn-primary">
                        Play Guided Meditation
                    </button>
                    <button onclick="document.querySelector('.modal-close').click()" class="btn btn-secondary">Close</button>
                </div>
            </div>
        `;
        window.app.createModal('Guided Meditation', content);
    }
}

function showGratitudePrompt() {
    if (window.app) {
        const content = `
            <div style="padding: 1rem;">
                <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">
                    Reflecting on what we're grateful for can significantly improve mental well-being. List three things you're grateful for today.
                </p>
                <div style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
                    <input type="text" placeholder="1. I am grateful for..." class="input-field" style="padding: 0.8rem; border: 1px solid var(--border); border-radius: 8px;">
                    <input type="text" placeholder="2. I am grateful for..." class="input-field" style="padding: 0.8rem; border: 1px solid var(--border); border-radius: 8px;">
                    <input type="text" placeholder="3. I am grateful for..." class="input-field" style="padding: 0.8rem; border: 1px solid var(--border); border-radius: 8px;">
                </div>
                <button onclick="window.app.showNotification('Gratitude journal saved! ✨', 'success'); document.querySelector('.modal-close').click()" class="btn btn-primary" style="width: 100%;">Save Entry</button>
            </div>
        `;
        window.app.createModal('Gratitude Practice', content);
    }
}

function showCopingStrategies() {
    if (window.app) {
        const content = `
            <div class="coping-strategies" style="padding: 1rem;">
                <div style="margin-bottom: 1.5rem; padding: 1rem; background: var(--surface-2); border-radius: 8px;">
                    <h4 style="color: var(--primary); margin-bottom: 0.5rem;">5-4-3-2-1 Grounding</h4>
                    <p style="font-size: 0.9rem; margin-bottom: 0.5rem;">Acknowledge:</p>
                    <ul style="padding-left: 1.5rem; font-size: 0.9rem; color: var(--text-secondary);">
                        <li>5 things you see</li>
                        <li>4 things you can touch</li>
                        <li>3 things you hear</li>
                        <li>2 things you can smell</li>
                        <li>1 thing you can taste</li>
                    </ul>
                </div>
                
                <div style="margin-bottom: 1.5rem; padding: 1rem; background: var(--surface-2); border-radius: 8px;">
                    <h4 style="color: var(--primary); margin-bottom: 0.5rem;">STOP Technique</h4>
                    <ul style="padding-left: 1.5rem; font-size: 0.9rem; color: var(--text-secondary);">
                        <li><strong>S</strong>top what you're doing</li>
                        <li><strong>T</strong>ake a breath</li>
                        <li><strong>O</strong>bserve your thoughts/feelings</li>
                        <li><strong>P</strong>roceed mindfully</li>
                    </ul>
                </div>
            </div>
        `;
        window.app.createModal('Coping Strategies', content);
    }
}

function callCrisisLine(number) {
    window.location.href = `tel:${number}`;
}

function textCrisisLine() {
    window.location.href = `sms:741741?body=HOME`;
}

function handleMentalChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMentalMessage();
    }
}



// Global Wrappers for AI features
function handleMoodInput(text) {
    if (window.mentalHealth) {
        window.mentalHealth.handleMoodInput(text);
    }
}

async function trainPersonalAI() {
    if (!window.moodAI || !window.app) return;
    
    // Show loading
    window.app.showNotification('Starting AI training...', 'info');
    
    // Attempt training
    const result = await window.moodAI.train(window.app.moodData);
    
    if (result.success) {
        window.app.showNotification(`Training complete! Loss: ${result.loss.toFixed(4)}`, 'success');
        
        // Show detail modal
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🧠</div>
                <h3>AI Model Updated!</h3>
                <p>Your personal mood AI has been trained on your ${window.app.moodData.length} entries.</p>
                <p>It will now be better at understanding your specific way of expressing feelings.</p>
                <div style="margin-top: 1rem; padding: 1rem; background: var(--surface-2); border-radius: 8px;">
                    <strong>Training Stats:</strong><br>
                    Loss: ${result.loss.toFixed(4)}<br>
                    Samples: ${window.app.moodData.length}
                </div>
            </div>
        `;
        window.app.createModal('Training Successful', content);
    } else {
        window.app.showNotification(result.message, 'error');
        
        // Explain why
        const content = `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
                <h3>Not Enough Data</h3>
                <p>${result.message}</p>
                <p>To train your personal AI, you need to log more mood entries with notes.</p>
                <p>Try to write at least a few words about how you feel when you log your mood!</p>
            </div>
        `;
        window.app.createModal('Training Failed', content);
    }
}
