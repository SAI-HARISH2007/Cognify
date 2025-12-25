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
            <div class="wellness-header card" style="background: var(--gradient-mental); color: white; text-align: center; position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 8rem; opacity: 0.1;">🧠</div>
                <div style="position: relative; z-index: 2;">
                    <h2 style="margin-bottom: 0.5rem; font-size: 2.2rem; font-weight: 700;">🧠 Mental Health Assistant</h2>
                    <p style="opacity: 0.9; font-size: 1.1rem;">Your compassionate AI companion for mental wellness</p>
                    <div style="margin-top: 1rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${weeklyAvg.toFixed(1)}/5</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Weekly Average</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${todayMood ? this.getMoodEmoji(todayMood.mood) : '😐'}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Today's Mood</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${this.app.calculateStreak ? this.app.calculateStreak(this.app.moodData) : 0}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Day Streak</div>
                        </div>
                    </div>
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
                
                <div class="mood-selector" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.5rem; margin-bottom: 1rem;">
                    <div class="mood-option ${todayMood?.mood === 1 ? 'selected' : ''}" onclick="logMood(1)" data-mood="1" style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                        <div style="font-size: 1.5rem;">😢</div>
                        <div style="font-size: 0.8rem;">Poor</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 2 ? 'selected' : ''}" onclick="logMood(2)" data-mood="2" style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                        <div style="font-size: 1.5rem;">😔</div>
                        <div style="font-size: 0.8rem;">Low</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 3 ? 'selected' : ''}" onclick="logMood(3)" data-mood="3" style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                        <div style="font-size: 1.5rem;">😐</div>
                        <div style="font-size: 0.8rem;">Okay</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 4 ? 'selected' : ''}" onclick="logMood(4)" data-mood="4" style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                        <div style="font-size: 1.5rem;">😊</div>
                        <div style="font-size: 0.8rem;">Good</div>
                    </div>
                    <div class="mood-option ${todayMood?.mood === 5 ? 'selected' : ''}" onclick="logMood(5)" data-mood="5" style="text-align: center; padding: 1rem 0.5rem; border: 2px solid var(--border); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                        <div style="font-size: 1.5rem;">😄</div>
                        <div style="font-size: 0.8rem;">Great</div>
                    </div>
                </div>
                
                <textarea id="mood-note" placeholder="What's on your mind? Share your thoughts..." style="width: 100%; padding: 0.8rem; border: 1px solid var(--border); border-radius: 8px; background: var(--background); color: var(--text); resize: vertical; min-height: 80px; font-family: inherit;"></textarea>
                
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
            <div class="card">
                <div class="card-header">
                    <span class="card-icon">🌱</span>
                    <div>
                        <h3 class="card-title">Wellness Tools</h3>
                        <p class="card-subtitle">Quick mental health support</p>
                    </div>
                </div>
                
                <div class="wellness-tools" style="display: grid; gap: 1rem;">
                    <button class="tool-btn" onclick="startBreathingExercise()" style="padding: 1rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.2s;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <span style="font-size: 1.5rem;">🫁</span>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Breathing Exercise</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">4-7-8 breathing technique</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="startMeditation()" style="padding: 1rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.2s;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <span style="font-size: 1.5rem;">🧘‍♀️</span>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Guided Meditation</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">5-minute mindfulness</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="showGratitudePrompt()" style="padding: 1rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.2s;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <span style="font-size: 1.5rem;">🙏</span>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Gratitude Practice</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">Three good things exercise</div>
                            </div>
                        </div>
                    </button>
                    
                    <button class="tool-btn" onclick="showCopingStrategies()" style="padding: 1rem; background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.2s;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <span style="font-size: 1.5rem;">🎯</span>
                            <div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">Coping Strategies</div>
                                <div style="color: var(--text-secondary); font-size: 0.85rem;">Grounding & relaxation</div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        `;
    }

    renderDailyWellness() {
        return `
            <div class="card daily-wellness" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 6rem; opacity: 0.1;">🌟</div>
                <div style="position: relative; z-index: 2;">
                    <h3 style="margin-bottom: 1rem; color: white;">🌟 Daily Affirmation</h3>
                    <div style="font-size: 1.1rem; font-style: italic; margin-bottom: 1.5rem; line-height: 1.6;" id="daily-affirmation">
                        "${this.getDailyAffirmation()}"
                    </div>
                    <button onclick="generateNewAffirmation()" style="background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.3); color: white; padding: 0.8rem 1.5rem; border-radius: 20px; cursor: pointer; font-weight: 500;">
                        ✨ New Affirmation
                    </button>
                </div>
            </div>
        `;
    }

    renderMentalHealthChat() {
        return `
            <div class="card">
                <div class="card-header">
                    <span class="card-icon">💬</span>
                    <div>
                        <h3 class="card-title">Mental Health Support Chat</h3>
                        <p class="card-subtitle">Talk to your compassionate AI companion</p>
                    </div>
                </div>
                
                <div class="mental-chat-container">
                    <div class="chat-messages" id="mental-chat-messages" style="height: 400px; overflow-y: auto; padding: 1rem; border: 1px solid var(--border); border-radius: 12px; margin-bottom: 1rem; background: var(--surface);">
                        <div class="message ai" style="margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 1rem;">
                            <div class="message-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: var(--gradient-mental); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">AI</div>
                            <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px; line-height: 1.5;">
                                Hello! I'm here to support you on your mental health journey. I'm trained to listen without judgment and help you work through your thoughts and feelings. Whether you're feeling stressed, anxious, sad, or just need someone to talk to, I'm here for you.<br><br>
                                How are you feeling today? What's on your mind?
                            </div>
                        </div>
                    </div>
                    
                    <div class="chat-input" style="display: flex; gap: 1rem;">
                        <input type="text" id="mental-chat-input" placeholder="Share your thoughts and feelings..." style="flex: 1; padding: 1rem; border: 1px solid var(--border); border-radius: 24px; background: var(--background); color: var(--text);" onkeypress="handleMentalChatKeyPress(event)">
                        <button onclick="sendMentalMessage()" class="btn btn-primary">Send</button>
                    </div>
                </div>
            </div>
        `;
    }

    renderCrisisResources() {
        return `
            <div class="card crisis-resources" style="border: 2px solid var(--danger); background: linear-gradient(135deg, #fef2f2, #fee2e2); position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 6rem; opacity: 0.1; color: var(--danger);">🆘</div>
                <div style="position: relative; z-index: 2;">
                    <div class="card-header" style="margin-bottom: 1.5rem;">
                        <span style="font-size: 2rem; margin-right: 1rem; color: var(--danger);">🆘</span>
                        <div>
                            <h3 style="margin: 0; color: var(--danger);">Crisis Support</h3>
                            <p style="color: #7f1d1d; margin: 0; font-size: 0.9rem;">Immediate help when you need it most</p>
                        </div>
                    </div>
                    
                    <div class="crisis-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
                        <div class="crisis-item" style="padding: 1rem; background: white; border-radius: 8px; border: 1px solid #fecaca; text-align: center;">
                            <h4 style="color: var(--danger); margin-bottom: 0.5rem; font-size: 1rem;">National Suicide Prevention Lifeline</h4>
                            <p style="font-weight: bold; font-size: 1.3rem; color: #1f2937; margin: 0.5rem 0;">988</p>
                            <p style="color: #6b7280; font-size: 0.85rem; margin: 0;">24/7 crisis support & suicide prevention</p>
                            <button onclick="callCrisisLine('988')" style="margin-top: 0.5rem; background: var(--danger); color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-size: 0.8rem;">Call Now</button>
                        </div>
                        
                        <div class="crisis-item" style="padding: 1rem; background: white; border-radius: 8px; border: 1px solid #fecaca; text-align: center;">
                            <h4 style="color: var(--danger); margin-bottom: 0.5rem; font-size: 1rem;">Crisis Text Line</h4>
                            <p style="font-weight: bold; font-size: 1.1rem; color: #1f2937; margin: 0.5rem 0;">Text HOME to 741741</p>
                            <p style="color: #6b7280; font-size: 0.85rem; margin: 0;">Free 24/7 text support for crisis situations</p>
                            <button onclick="textCrisisLine()" style="margin-top: 0.5rem; background: var(--danger); color: white; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font-size: 0.8rem;">Text Now</button>
                        </div>
                    </div>
                    
                    <div style="margin-top: 1rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid var(--danger);">
                        <p style="color: #7f1d1d; font-size: 0.9rem; margin: 0; font-weight: 500;">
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

    // AI Chat functionality
    async generateAIResponse(userMessage) {
        // Simple mental health support responses
        const responses = [
            "I hear you, and what you're feeling is valid. It takes courage to share your thoughts.",
            "Thank you for trusting me with your feelings. How long have you been experiencing this?",
            "It sounds like you're going through a difficult time. What usually helps you feel better?",
            "Your feelings matter, and it's okay to not be okay sometimes. What support do you have around you?",
            "I'm here to listen without judgment. Can you tell me more about what's troubling you?",
            "That sounds really challenging. Have you been able to talk to anyone else about this?",
            "It's completely normal to feel overwhelmed sometimes. What small step could you take today to care for yourself?"
        ];

        // Add small delay to simulate thinking
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Global functions for mental health interactions
function generateNewAffirmation() {
    if (window.app?.currentPage === 'mental-wellness') {
        const mental = new MentalHealth(window.app);
        mental.generateNewAffirmation();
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
                
                <div id="session-info" style="margin-bottom: 2rem; padding: 1rem; background: var(--surface-2); border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="color: var(--text-secondary);">Session Duration:</span>
                        <span id="session-timer" style="font-weight: bold; color: var(--primary);">0:00</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--text-secondary);">Cycles Completed:</span>
                        <span id="cycle-counter" style="font-weight: bold; color: var(--primary);">0</span>
                    </div>
                </div>
                
                <div style="margin: 2rem 0;">
                    <button id="breathing-start-btn" onclick="startBreathing()" class="btn btn-primary">Start Breathing</button>
                    <button id="breathing-stop-btn" onclick="stopBreathing()" class="btn btn-secondary" style="margin-left: 1rem; display: none;">Stop</button>
                </div>
                
                <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5;">
                    <p><strong>4-7-8 Breathing Technique:</strong></p>
                    <p>• Inhale for 4 seconds<br>• Hold for 7 seconds<br>• Exhale for 8 seconds</p>
                    <p style="font-size: 0.8rem;">This technique helps activate your body's relaxation response and reduce anxiety.</p>
                </div>
            </div>
        `;
        
        window.app.createModal('Breathing Exercise with Timer', content);
    }
}

let breathingState = {
    isActive: false,
    currentPhase: 0, // 0: inhale, 1: hold, 2: exhale
    phaseTimeLeft: 0,
    cycleCount: 0,
    sessionStartTime: null,
    sessionTimer: null,
    phaseTimer: null,
    progressTimer: null
};

function startBreathing() {
    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    const countdown = document.getElementById('breathing-countdown');
    const startBtn = document.getElementById('breathing-start-btn');
    const stopBtn = document.getElementById('breathing-stop-btn');
    const phaseInfo = document.getElementById('phase-info');
    
    if (!circle || !text || !countdown) return;
    
    // Reset state
    breathingState.isActive = true;
    breathingState.currentPhase = 0;
    breathingState.cycleCount = 0;
    breathingState.sessionStartTime = Date.now();
    
    // Update UI
    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
    
    // Phase durations in seconds
    const phaseDurations = [4, 7, 8]; // inhale, hold, exhale
    const phaseNames = ['Inhale', 'Hold', 'Exhale'];
    const phaseInstructions = [
        'Breathe in slowly through your nose',
        'Hold your breath gently',
        'Exhale slowly through your mouth'
    ];
    
    // Start session timer
    breathingState.sessionTimer = setInterval(() => {
        updateSessionTimer();
    }, 1000);
    
    function startPhase() {
        if (!breathingState.isActive) return;
        
        const currentPhaseDuration = phaseDurations[breathingState.currentPhase];
        breathingState.phaseTimeLeft = currentPhaseDuration;
        
        // Update UI
        text.textContent = phaseNames[breathingState.currentPhase];
        phaseInfo.textContent = phaseInstructions[breathingState.currentPhase];
        
        // Apply animation class
        circle.classList.remove('inhale', 'exhale');
        if (breathingState.currentPhase === 0) { // Inhale
            circle.classList.add('inhale');
        } else if (breathingState.currentPhase === 2) { // Exhale
            circle.classList.add('exhale');
        }
        
        // Start countdown and progress
        startPhaseCountdown();
        updateProgressBar();
    }
    
    function startPhaseCountdown() {
        breathingState.phaseTimer = setInterval(() => {
            if (!breathingState.isActive) return;
            
            countdown.textContent = breathingState.phaseTimeLeft;
            breathingState.phaseTimeLeft--;
            
            if (breathingState.phaseTimeLeft < 0) {
                clearInterval(breathingState.phaseTimer);
                nextPhase();
            }
        }, 1000);
        
        // Update progress bar more frequently for smooth animation
        breathingState.progressTimer = setInterval(() => {
            if (!breathingState.isActive) return;
            updateProgressBar();
        }, 100);
    }
    
    function nextPhase() {
        breathingState.currentPhase++;
        
        if (breathingState.currentPhase >= 3) {
            // Completed a full cycle
            breathingState.currentPhase = 0;
            breathingState.cycleCount++;
            updateCycleCounter();
        }
        
        if (breathingState.isActive) {
            startPhase();
        }
    }
    
    function updateProgressBar() {
        const progressBar = document.getElementById('progress-bar');
        if (!progressBar || !breathingState.isActive) return;
        
        const currentPhaseDuration = phaseDurations[breathingState.currentPhase];
        const progress = ((currentPhaseDuration - breathingState.phaseTimeLeft) / currentPhaseDuration) * 100;
        progressBar.style.width = Math.max(0, Math.min(100, progress)) + '%';
    }
    
    function updateCycleCounter() {
        const counter = document.getElementById('cycle-counter');
        if (counter) {
            counter.textContent = breathingState.cycleCount;
        }
    }
    
    // Start first phase
    startPhase();
}

function updateSessionTimer() {
    const timer = document.getElementById('session-timer');
    if (!timer || !breathingState.sessionStartTime) return;
    
    const elapsed = Math.floor((Date.now() - breathingState.sessionStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    
    timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function stopBreathing() {
    breathingState.isActive = false;
    
    // Clear all timers
    if (breathingState.sessionTimer) {
        clearInterval(breathingState.sessionTimer);
        breathingState.sessionTimer = null;
    }
    if (breathingState.phaseTimer) {
        clearInterval(breathingState.phaseTimer);
        breathingState.phaseTimer = null;
    }
    if (breathingState.progressTimer) {
        clearInterval(breathingState.progressTimer);
        breathingState.progressTimer = null;
    }
    
    // Reset UI
    const circle = document.getElementById('breathing-circle');
    const text = document.getElementById('breathing-text');
    const countdown = document.getElementById('breathing-countdown');
    const startBtn = document.getElementById('breathing-start-btn');
    const stopBtn = document.getElementById('breathing-stop-btn');
    const progressBar = document.getElementById('progress-bar');
    const phaseInfo = document.getElementById('phase-info');
    
    if (circle) {
        circle.classList.remove('inhale', 'exhale');
    }
    if (text) {
        text.textContent = 'Ready';
    }
    if (countdown) {
        countdown.textContent = '';
    }
    if (startBtn) {
        startBtn.style.display = 'inline-block';
    }
    if (stopBtn) {
        stopBtn.style.display = 'none';
    }
    if (progressBar) {
        progressBar.style.width = '0%';
    }
    if (phaseInfo) {
        phaseInfo.textContent = 'Click Start to begin the breathing exercise';
    }
    
    // Show completion message if they completed at least one cycle
    if (breathingState.cycleCount > 0) {
        const sessionDuration = Math.floor((Date.now() - breathingState.sessionStartTime) / 1000);
        const minutes = Math.floor(sessionDuration / 60);
        const seconds = sessionDuration % 60;
        
        if (window.app && window.app.showNotification) {
            window.app.showNotification(
                `Great job! You completed ${breathingState.cycleCount} breathing cycle${breathingState.cycleCount > 1 ? 's' : ''} in ${minutes}:${seconds.toString().padStart(2, '0')}. How do you feel?`, 
                'success'
            );
        }
    }
}

function startMeditation() {
    if (window.app) {
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🧘‍♀️</div>
                <h3 style="margin-bottom: 1rem;">5-Minute Mindfulness</h3>
                <div id="meditation-timer" style="font-size: 3rem; margin: 2rem 0; color: var(--primary); font-weight: bold;">5:00</div>
                <div style="margin-bottom: 2rem;">
                    <button onclick="startMeditationTimer()" class="btn btn-primary">Start Meditation</button>
                    <button onclick="stopMeditation()" class="btn btn-secondary" style="margin-left: 1rem;">Stop</button>
                </div>
                <div id="meditation-guidance" style="font-style: italic; color: var(--text-secondary); line-height: 1.6; max-width: 400px; margin: 0 auto;">
                    Find a comfortable position, close your eyes if you'd like, and focus on your breath. Let your thoughts come and go naturally...
                </div>
            </div>
        `;
        
        window.app.createModal('Guided Meditation', content);
    }
}

function startMeditationTimer() {
    let timeLeft = 300; // 5 minutes in seconds
    const timer = document.getElementById('meditation-timer');
    const guidance = document.getElementById('meditation-guidance');
    
    const guidanceTexts = [
        "Find a comfortable position and gently close your eyes...",
        "Notice your breath flowing naturally, without trying to change it...",
        "If your mind wanders, gently bring your attention back to your breath...",
        "Feel the sensation of air entering and leaving your body...",
        "Allow yourself to be present in this moment...",
        "Release any tension you're holding in your body...",
        "Continue breathing deeply and naturally...",
        "You're doing wonderfully, just continue to breathe..."
    ];
    
    let guidanceIndex = 0;
    
    window.meditationInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        if (timer) {
            timer.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        // Change guidance text every 40 seconds
        if (timeLeft % 40 === 0 && guidance) {
            guidance.textContent = guidanceTexts[guidanceIndex % guidanceTexts.length];
            guidanceIndex++;
        }
        
        if (timeLeft <= 0) {
            clearInterval(window.meditationInterval);
            if (timer) timer.textContent = "Complete! ✨";
            if (guidance) guidance.textContent = "Well done! Take a moment to notice how you feel.";
        }
        
        timeLeft--;
    }, 1000);
}

function stopMeditation() {
    if (window.meditationInterval) {
        clearInterval(window.meditationInterval);
        window.meditationInterval = null;
    }
    const timer = document.getElementById('meditation-timer');
    const guidance = document.getElementById('meditation-guidance');
    
    if (timer) timer.textContent = '5:00';
    if (guidance) guidance.textContent = 'Find a comfortable position, close your eyes if you\'d like, and focus on your breath. Let your thoughts come and go naturally...';
}

function showGratitudePrompt() {
    if (window.app) {
        const content = `
            <div style="padding: 2rem;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🙏</div>
                    <h3>Gratitude Practice</h3>
                    <p style="color: var(--text-secondary);">Take a moment to reflect on the positive aspects of your day</p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">1. I'm grateful for:</label>
                    <input type="text" id="gratitude1" placeholder="Something you appreciate today..." style="width: 100%; padding: 1rem; border: 1px solid var(--border); border-radius: 8px; background: var(--background); color: var(--text);">
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">2. I'm grateful for:</label>
                    <input type="text" id="gratitude2" placeholder="Another thing you're thankful for..." style="width: 100%; padding: 1rem; border: 1px solid var(--border); border-radius: 8px; background: var(--background); color: var(--text);">
                </div>
                
                <div style="margin-bottom: 2rem;">
                    <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">3. I'm grateful for:</label>
                    <input type="text" id="gratitude3" placeholder="One more thing that made you smile..." style="width: 100%; padding: 1rem; border: 1px solid var(--border); border-radius: 8px; background: var(--background); color: var(--text);">
                </div>
                
                <div style="text-align: center;">
                    <button onclick="saveGratitude()" class="btn btn-primary">Save My Gratitude ✨</button>
                </div>
                
                <div style="margin-top: 2rem; padding: 1rem; background: var(--surface-2); border-radius: 8px; font-size: 0.9rem; color: var(--text-secondary); text-align: center;">
                    <p style="margin: 0;"><strong>💡 Tip:</strong> Regular gratitude practice can improve mood, reduce stress, and increase overall life satisfaction.</p>
                </div>
            </div>
        `;
        
        window.app.createModal('Gratitude Practice', content);
    }
}

function saveGratitude() {
    const gratitude1 = document.getElementById('gratitude1')?.value;
    const gratitude2 = document.getElementById('gratitude2')?.value;
    const gratitude3 = document.getElementById('gratitude3')?.value;
    
    if (!gratitude1 && !gratitude2 && !gratitude3) {
        alert('Please fill in at least one gratitude item.');
        return;
    }
    
    const gratitudeEntry = {
        date: new Date().toISOString().split('T')[0],
        items: [gratitude1, gratitude2, gratitude3].filter(item => item.trim())
    };
    
    // Save to app data if available
    if (window.app && window.app.saveGratitudeEntry) {
        window.app.saveGratitudeEntry(gratitudeEntry);
    }
    
    // Show success message
    if (window.app && window.app.closeModal) {
        window.app.closeModal();
        window.app.showNotification('Gratitude saved! 🙏 Thank you for taking time to reflect on the positive.', 'success');
    } else {
        alert('Thank you for practicing gratitude! 🙏');
    }
}

function showCopingStrategies() {
    if (window.app) {
        const content = `
            <div style="padding: 2rem;">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🎯</div>
                    <h3>Coping Strategies</h3>
                    <p style="color: var(--text-secondary);">Quick techniques to help you feel more grounded and calm</p>
                </div>
                
                <div style="display: grid; gap: 1.5rem;">
                    <div class="coping-strategy" style="padding: 1.5rem; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2);">
                        <h4 style="margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                            <span>👁️</span> 5-4-3-2-1 Grounding Technique
                        </h4>
                        <p style="margin-bottom: 1rem; line-height: 1.6;">This technique helps bring your attention to the present moment through your senses:</p>
                        <ul style="margin: 0; padding-left: 1.5rem; line-height: 1.6;">
                            <li><strong>5 things</strong> you can see around you</li>
                            <li><strong>4 things</strong> you can physically touch</li>
                            <li><strong>3 things</strong> you can hear</li>
                            <li><strong>2 things</strong> you can smell</li>
                            <li><strong>1 thing</strong> you can taste</li>
                        </ul>
                        <button onclick="startGroundingExercise()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary); color: white; border: none; border-radius: 6px; cursor: pointer;">Try Now</button>
                    </div>
                    
                    <div class="coping-strategy" style="padding: 1.5rem; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2);">
                        <h4 style="margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                            <span>💪</span> Progressive Muscle Relaxation
                        </h4>
                        <p style="margin-bottom: 1rem; line-height: 1.6;">Tense and then relax each muscle group in your body, starting from your toes and working up to your head. Hold the tension for 5 seconds, then release and notice the contrast.</p>
                        <p style="margin: 0; font-style: italic; color: var(--text-secondary);">This helps release physical tension and promotes relaxation.</p>
                    </div>
                    
                    <div class="coping-strategy" style="padding: 1.5rem; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2);">
                        <h4 style="margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                            <span>🌬️</span> Box Breathing
                        </h4>
                        <p style="margin-bottom: 1rem; line-height: 1.6;">Breathe in a square pattern:</p>
                        <ul style="margin: 0; padding-left: 1.5rem; line-height: 1.6;">
                            <li>Inhale for 4 counts</li>
                            <li>Hold for 4 counts</li>
                            <li>Exhale for 4 counts</li>
                            <li>Hold empty for 4 counts</li>
                        </ul>
                        <button onclick="startBoxBreathing()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: var(--primary); color: white; border: none; border-radius: 6px; cursor: pointer;">Try Box Breathing</button>
                    </div>
                </div>
                
                <div style="margin-top: 2rem; padding: 1rem; background: linear-gradient(135deg, #e0f2fe, #b3e5fc); border-radius: 8px; text-align: center;">
                    <p style="margin: 0; color: #01579b; font-weight: 500;">
                        💡 Remember: Different techniques work for different people. Try several to find what works best for you.
                    </p>
                </div>
            </div>
        `;
        
        window.app.createModal('Coping Strategies', content);
    }
}

function startGroundingExercise() {
    if (window.app && window.app.closeModal) {
        window.app.closeModal();
    }
    
    const steps = [
        { count: 5, sense: "see", instruction: "Look around and name 5 things you can see" },
        { count: 4, sense: "touch", instruction: "Notice 4 things you can physically touch" },
        { count: 3, sense: "hear", instruction: "Listen for 3 things you can hear" },
        { count: 2, sense: "smell", instruction: "Identify 2 things you can smell" },
        { count: 1, sense: "taste", instruction: "Notice 1 thing you can taste" }
    ];
    
    let currentStep = 0;
    
    function showStep() {
        if (currentStep >= steps.length) {
            if (window.app) {
                window.app.showNotification('Great job! You\'ve completed the grounding exercise. How do you feel?', 'success');
            }
            return;
        }
        
        const step = steps[currentStep];
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">👁️</div>
                <h3>5-4-3-2-1 Grounding Exercise</h3>
                <div style="margin: 2rem 0;">
                    <div style="font-size: 4rem; color: var(--primary); margin-bottom: 1rem;">${step.count}</div>
                    <p style="font-size: 1.2rem; margin-bottom: 2rem;">${step.instruction}</p>
                </div>
                <div style="margin: 2rem 0;">
                    <button onclick="nextGroundingStep()" class="btn btn-primary">Done - Next Step</button>
                </div>
                <div style="color: var(--text-secondary); font-size: 0.9rem;">
                    Step ${currentStep + 1} of ${steps.length}
                </div>
            </div>
        `;
        
        if (window.app) {
            window.app.createModal('Grounding Exercise', content);
        }
    }
    
    window.currentGroundingStep = currentStep;
    window.nextGroundingStep = function() {
        currentStep++;
        window.currentGroundingStep = currentStep;
        if (window.app && window.app.closeModal) {
            window.app.closeModal();
        }
        setTimeout(showStep, 300);
    };
    
    showStep();
}

function startBoxBreathing() {
    if (window.app) {
        const content = `
            <div style="text-align: center; padding: 2rem;">
                <div id="box-breathing-visual" style="width: 200px; height: 200px; border: 4px solid var(--primary); margin: 2rem auto; display: flex; align-items: center; justify-content: center; transition: all 4s ease-in-out; position: relative;">
                    <div id="box-breathing-text" style="font-size: 1.2rem; font-weight: bold; color: var(--primary);">Ready</div>
                    <div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%); font-size: 0.9rem; color: var(--text-secondary);">Inhale</div>
                    <div style="position: absolute; right: -50px; top: 50%; transform: translateY(-50%); font-size: 0.9rem; color: var(--text-secondary);">Hold</div>
                    <div style="position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%); font-size: 0.9rem; color: var(--text-secondary);">Exhale</div>
                    <div style="position: absolute; left: -40px; top: 50%; transform: translateY(-50%); font-size: 0.9rem; color: var(--text-secondary);">Hold</div>
                </div>
                <div style="margin: 2rem 0;">
                    <button onclick="startBoxBreathingAnimation()" class="btn btn-primary">Start</button>
                    <button onclick="stopBoxBreathing()" class="btn btn-secondary" style="margin-left: 1rem;">Stop</button>
                </div>
                <div style="color: var(--text-secondary);">
                    <p><strong>Box Breathing:</strong> 4-4-4-4 pattern</p>
                    <p style="font-size: 0.9rem;">Follow the square and breathe with each side</p>
                </div>
            </div>
        `;
        
        window.app.createModal('Box Breathing', content);
    }
}

function startBoxBreathingAnimation() {
    const box = document.getElementById('box-breathing-visual');
    const text = document.getElementById('box-breathing-text');
    
    if (!box || !text) return;
    
    let step = 0;
    const steps = ['Inhale', 'Hold', 'Exhale', 'Hold'];
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    
    function breatheBoxCycle() {
        const currentStep = steps[step];
        text.textContent = currentStep;
        box.style.borderColor = colors[step];
        
        setTimeout(() => {
            step = (step + 1) % 4;
            if (window.boxBreathingActive) breatheBoxCycle();
        }, 4000);
    }
    
    window.boxBreathingActive = true;
    breatheBoxCycle();
}

function stopBoxBreathing() {
    window.boxBreathingActive = false;
    const box = document.getElementById('box-breathing-visual');
    const text = document.getElementById('box-breathing-text');
    
    if (box) box.style.borderColor = 'var(--primary)';
    if (text) text.textContent = 'Ready';
}

// Mental Health Chat Functions
function handleMentalChatKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMentalMessage();
    }
}

async function sendMentalMessage() {
    const input = document.getElementById('mental-chat-input');
    const messagesContainer = document.getElementById('mental-chat-messages');
    
    if (!input || !messagesContainer || !input.value.trim()) return;
    
    const userMessage = input.value.trim();
    input.value = '';
    
    // Add user message
    const userMessageHTML = `
        <div class="message user" style="margin-bottom: 1rem; display: flex; justify-content: flex-end;">
            <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--primary); color: white; border-bottom-right-radius: 4px; line-height: 1.5;">
                ${userMessage}
            </div>
        </div>
    `;
    
    messagesContainer.insertAdjacentHTML('beforeend', userMessageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Show typing indicator
    const typingHTML = `
        <div class="message ai typing" style="margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 1rem;">
            <div class="message-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: var(--gradient-mental); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">AI</div>
            <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px; line-height: 1.5;">
                <div style="display: flex; gap: 4px;">
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--text-secondary); animation: pulse 1.5s infinite;"></div>
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--text-secondary); animation: pulse 1.5s infinite 0.5s;"></div>
                    <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--text-secondary); animation: pulse 1.5s infinite 1s;"></div>
                </div>
            </div>
        </div>
    `;
    
    messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    try {
        // Generate AI response
        const mentalHealth = new MentalHealth(window.app);
        const aiResponse = await mentalHealth.generateAIResponse(userMessage);
        
        // Remove typing indicator
        const typingElement = messagesContainer.querySelector('.typing');
        if (typingElement) typingElement.remove();
        
        // Add AI response
        const aiMessageHTML = `
            <div class="message ai" style="margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 1rem;">
                <div class="message-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: var(--gradient-mental); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">AI</div>
                <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px; line-height: 1.5;">
                    ${aiResponse}
                </div>
            </div>
        `;
        
        messagesContainer.insertAdjacentHTML('beforeend', aiMessageHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
    } catch (error) {
        // Remove typing indicator
        const typingElement = messagesContainer.querySelector('.typing');
        if (typingElement) typingElement.remove();
        
        // Show error message
        const errorHTML = `
            <div class="message ai" style="margin-bottom: 1rem; display: flex; align-items: flex-start; gap: 1rem;">
                <div class="message-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: var(--danger); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">AI</div>
                <div class="message-content" style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px; line-height: 1.5;">
                    I apologize, but I'm having trouble responding right now. Please try again, or if you're in crisis, please reach out to the resources listed above.
                </div>
            </div>
        `;
        
        messagesContainer.insertAdjacentHTML('beforeend', errorHTML);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// Crisis support functions
function callCrisisLine(number) {
    window.open(`tel:${number}`, '_self');
}

function textCrisisLine() {
    window.open('sms:741741?body=HOME', '_self');
}