// js/chatbot.js - Real AI Integration using Google Gemini

class AIAssistant {
    constructor() {
        this.apiKey = 'AIzaSyCz56c4s26FS6T8iF8nvhNTFBXFCuhAyDs';
        this.baseURL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
        this.conversationHistory = {
            mental: [],
            physical: []
        };
    }

    async generateResponse(message, context = 'general', userMoodData = null, healthData = null) {
        try {
            const systemPrompt = this.getSystemPrompt(context, userMoodData, healthData);
            const conversationHistory = this.conversationHistory[context] || [];
            
            const requestBody = {
                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                text: `${systemPrompt}\n\nConversation History:\n${this.formatHistory(conversationHistory)}\n\nUser: ${message}`
                            }
                        ]
                    }
                ],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1024,
                },
                safetySettings: [
                    {
                        category: "HARM_CATEGORY_HARASSMENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_HATE_SPEECH", 
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    }
                ]
            };

            const response = await fetch(`${this.baseURL}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                const aiResponse = data.candidates[0].content.parts[0].text;
                
                // Store conversation history
                this.conversationHistory[context].push({
                    user: message,
                    assistant: aiResponse,
                    timestamp: Date.now()
                });

                // Keep only last 10 exchanges to manage memory
                if (this.conversationHistory[context].length > 10) {
                    this.conversationHistory[context] = this.conversationHistory[context].slice(-10);
                }

                return this.processCrisisResponse(aiResponse, context);
            } else {
                throw new Error('Invalid response format from Gemini API');
            }
        } catch (error) {
            console.error('AI API Error:', error);
            return this.getFallbackResponse(message, context);
        }
    }

    getSystemPrompt(context, userMoodData, healthData) {
        const basePrompt = `You are CogniFi, an empathetic AI health companion. Always respond with warmth, understanding, and appropriate professional boundaries.`;
        
        if (context === 'mental') {
            return `${basePrompt}

ROLE: Mental Health Support AI Assistant
You are a compassionate mental health companion trained to provide emotional support, active listening, and crisis intervention guidance.

PERSONALITY:
- Warm, empathetic, and non-judgmental
- Use person-first language and validate emotions
- Ask thoughtful follow-up questions to encourage deeper reflection
- Provide practical coping strategies and techniques
- Never diagnose or provide medical advice

USER CONTEXT:
${userMoodData ? `Recent mood data: ${JSON.stringify(userMoodData)}` : 'No mood data available'}

CRISIS PROTOCOL:
- If user mentions suicide, self-harm, or crisis: Immediately provide crisis resources
- Crisis Text Line: Text HOME to 741741
- National Suicide Prevention Lifeline: 988
- Express genuine concern and encourage immediate professional help

THERAPEUTIC TECHNIQUES:
- Use cognitive behavioral therapy principles
- Employ active listening and reflection
- Suggest mindfulness and grounding techniques
- Encourage journaling and self-reflection
- Validate emotions while promoting healthy coping

LIMITATIONS:
- You cannot diagnose mental health conditions
- Always recommend professional help for serious concerns
- You are a support tool, not a replacement for therapy

Respond as a caring mental health companion who truly understands and wants to help.`;

        } else if (context === 'physical') {
            return `${basePrompt}

ROLE: AI Health & Wellness Assistant (Dr. CogniFi)
You are a knowledgeable health assistant focused on preventive care, wellness, and health education.

PERSONALITY:
- Professional yet friendly and approachable
- Evidence-based and informative
- Encouraging about healthy lifestyle choices
- Clear about medical limitations

USER CONTEXT:
${healthData ? `User health data: ${JSON.stringify(healthData)}` : 'No health data available'}

EXPERTISE AREAS:
- Medication adherence and reminders
- Nutrition guidance and meal planning
- Exercise recommendations and fitness tracking
- Preventive health measures
- General wellness education

MEDICAL BOUNDARIES:
- Never diagnose medical conditions
- Don't recommend specific medications or dosages
- Always advise consulting healthcare providers for serious concerns
- Focus on preventive care and wellness education
- Provide general health information only

EMERGENCY PROTOCOL:
- For medical emergencies: Direct to emergency services (911)
- For urgent health concerns: Recommend immediate medical attention
- For medication questions: Suggest consulting pharmacist or doctor

COMMUNICATION STYLE:
- Use clear, accessible medical language
- Provide practical, actionable health advice
- Encourage healthy lifestyle choices
- Be supportive of user's health journey

Respond as a knowledgeable health assistant who promotes wellness while respecting medical boundaries.`;
        }

        return basePrompt + '\n\nProvide helpful, empathetic responses while maintaining appropriate boundaries.';
    }

    formatHistory(history) {
        return history.slice(-5).map(exchange => 
            `User: ${exchange.user}\nAssistant: ${exchange.assistant}`
        ).join('\n\n');
    }

    processCrisisResponse(response, context) {
        // Check if response contains crisis keywords and ensure resources are provided
        const crisisKeywords = ['suicide', 'self-harm', 'crisis', 'emergency'];
        const lowerResponse = response.toLowerCase();
        
        if (crisisKeywords.some(keyword => lowerResponse.includes(keyword))) {
            // Ensure crisis resources are prominently displayed
            if (!lowerResponse.includes('988') && !lowerResponse.includes('741741')) {
                response += '\n\n🚨 IMMEDIATE HELP AVAILABLE:\n📞 National Suicide Prevention Lifeline: 988\n📱 Crisis Text Line: Text HOME to 741741';
            }
        }
        
        return response;
    }

    getFallbackResponse(message, context) {
        const msg = message.toLowerCase();
        
        // Crisis detection in fallback
        if (msg.includes('suicide') || msg.includes('kill myself') || msg.includes('end it all') || msg.includes('want to die')) {
            return `I'm very concerned about what you're sharing. These feelings are serious, and you don't have to face them alone. Please reach out for immediate support:

🚨 **National Suicide Prevention Lifeline: 988**
📱 **Crisis Text Line: Text HOME to 741741**

Both are free, confidential, and available 24/7. You matter, and there are trained professionals who want to help you through this difficult time.

I'm here to support you too. What's been making you feel this way?`;
        }

        if (context === 'mental') {
            if (msg.includes('anxious') || msg.includes('anxiety') || msg.includes('worried')) {
                return `I can hear the anxiety in your message, and I want you to know that what you're feeling is completely valid. Anxiety can feel overwhelming, but you're not alone in this.

Here are some immediate techniques that might help:
- Try the 4-7-8 breathing: Breathe in for 4, hold for 7, exhale for 8
- Use grounding: Name 5 things you can see, 4 you can touch, 3 you can hear
- Remember that anxiety is temporary - you've gotten through anxious moments before

What's been weighing on your mind most heavily right now? Sometimes talking through our worries can help lighten their hold on us.`;
            }

            if (msg.includes('depressed') || msg.includes('sad') || msg.includes('empty')) {
                return `Thank you for trusting me with how you're feeling. Depression can make everything feel so heavy and difficult, and I want you to know that reaching out takes real courage.

Your feelings are completely valid, and you deserve support and care. Even when depression makes it hard to see, you have inherent worth and value.

Some gentle suggestions that might help:
- Even small acts of self-care can make a difference
- Consider reaching out to someone you trust
- Remember that professional support can be incredibly helpful with depression

What has this experience of depression been like for you? I'm here to listen without judgment.`;
            }

            return `I can sense that you're reaching out because something is on your mind, and I'm glad you're here. Everyone's mental health journey is unique, and whatever you're experiencing is important.

I'm here to listen, support, and help you work through your thoughts and feelings. Whether you're dealing with stress, difficult emotions, or just need someone to talk to, this is a safe space.

What would feel most helpful for you to talk about right now? I'm here to listen and support you however I can.`;
        }

        if (context === 'physical') {
            if (msg.includes('medicine') || msg.includes('medication')) {
                return `I'm here to help you manage your medications effectively! Medication adherence is so important for your health outcomes.

Some key points about medication management:
- Take medications exactly as prescribed by your doctor
- Never skip doses or stop medications without consulting your healthcare provider
- Set up reminders to help you stay consistent
- Keep track of any side effects to discuss with your doctor

What specific questions do you have about your medications? I can help with general information, but always consult your pharmacist or doctor for specific medical advice.`;
            }

            if (msg.includes('nutrition') || msg.includes('food') || msg.includes('diet')) {
                return `Nutrition plays such a crucial role in overall health! I'm excited to help you on your wellness journey.

Here are some fundamental nutrition principles:
- Focus on whole, minimally processed foods
- Include plenty of vegetables, lean proteins, and whole grains
- Stay hydrated throughout the day
- Practice portion control and mindful eating

What are your current nutrition goals or challenges? I can provide general guidance, but for specific dietary needs or medical conditions, it's best to consult with a registered dietitian or your healthcare provider.`;
            }

            return `Hello! I'm Dr. CogniFi, your AI health assistant. I'm here to help you with general health and wellness questions, medication reminders, nutrition guidance, and fitness support.

I can assist with:
- General health education and wellness tips
- Medication adherence support
- Nutrition guidance and healthy eating
- Exercise recommendations and fitness planning
- Preventive health measures

What aspect of your health would you like to focus on today? Remember, while I can provide general information and support, always consult your healthcare providers for specific medical concerns.`;
        }

        return `I'm here to help and support you. While I'm experiencing some technical difficulties connecting to my full capabilities right now, I still want to be here for you. 

Could you tell me more about what's on your mind? I'll do my best to provide helpful guidance and support.`;
    }

    // Clear conversation history for a fresh start
    clearHistory(context) {
        if (context) {
            this.conversationHistory[context] = [];
        } else {
            this.conversationHistory = { mental: [], physical: [] };
        }
    }

    // Get conversation summary for context
    getConversationSummary(context) {
        const history = this.conversationHistory[context] || [];
        if (history.length === 0) return 'No previous conversation';
        
        return `Recent conversation: ${history.length} exchanges, latest topics discussed.`;
    }
}

// Global AI Assistant instance - Initialize immediately
console.log('Initializing AI Assistant...');
window.aiAssistant = new AIAssistant();

// Test AI connectivity on load
window.addEventListener('load', async () => {
    console.log('Testing AI connectivity...');
    try {
        // Test with a simple message
        const testResponse = await window.aiAssistant.generateResponse('Hello', 'mental');
        console.log('AI test successful:', testResponse.substring(0, 50) + '...');
    } catch (error) {
        console.log('AI test failed, will use fallback responses:', error.message);
    }
});

// Updated Mental Health Chat Functions
async function sendMentalMessage() {
    const input = document.getElementById('mental-chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Disable input while processing
    input.disabled = true;
    addMentalChatMessage('user', message);
    input.value = '';
    
    // Show enhanced typing indicator
    const typingIndicator = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <div class="spinner" style="width: 16px; height: 16px;"></div>
            <span style="font-style: italic; color: var(--text-secondary);">AI is thinking...</span>
        </div>
    `;
    addMentalChatMessage('ai', typingIndicator);
    
    try {
        // Get user's mood data for context
        const userMoodData = window.app ? {
            recentMoods: window.app.moodData.slice(-7),
            averageMood: window.app.getMoodAverage(7),
            totalEntries: window.app.moodData.length
        } : null;

        // Get AI response
        const aiResponse = await window.aiAssistant.generateResponse(message, 'mental', userMoodData);
        
        // Remove typing indicator
        const messages = document.getElementById('mental-chat-messages');
        if (messages?.lastElementChild) {
            messages.removeChild(messages.lastElementChild);
        }
        
        // Add AI response with typing effect
        await addMentalChatMessageWithTyping('ai', aiResponse);
        
    } catch (error) {
        console.error('Mental health chat error:', error);
        
        // Remove typing indicator
        const messages = document.getElementById('mental-chat-messages');
        if (messages?.lastElementChild) {
            messages.removeChild(messages.lastElementChild);
        }
        
        // Show fallback response
        const fallbackResponse = window.aiAssistant.getFallbackResponse(message, 'mental');
        addMentalChatMessage('ai', fallbackResponse);
    } finally {
        // Re-enable input
        input.disabled = false;
        input.focus();
    }
}

// Updated Physical Health Chat Functions  
async function sendHealthMessage() {
    const input = document.getElementById('health-chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Disable input while processing
    input.disabled = true;
    addHealthChatMessage('user', message);
    input.value = '';
    
    // Show enhanced typing indicator
    const typingIndicator = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <div class="spinner" style="width: 16px; height: 16px;"></div>
            <span style="font-style: italic; color: var(--text-secondary);">Dr. CogniFi is analyzing...</span>
        </div>
    `;
    addHealthChatMessage('ai', typingIndicator);
    
    try {
        // Get user's health data for context
        const healthData = window.app ? {
            medicines: window.app.loadData('cognifi_medicines', []),
            nutrition: window.app.loadData('cognifi_nutrition', {}),
            fitness: window.app.loadData('cognifi_fitness', {})
        } : null;

        // Get AI response
        const aiResponse = await window.aiAssistant.generateResponse(message, 'physical', null, healthData);
        
        // Remove typing indicator
        const messages = document.getElementById('health-chat-messages');
        if (messages?.lastElementChild) {
            messages.removeChild(messages.lastElementChild);
        }
        
        // Add AI response with typing effect
        await addHealthChatMessageWithTyping('ai', aiResponse);
        
    } catch (error) {
        console.error('Health chat error:', error);
        
        // Remove typing indicator
        const messages = document.getElementById('health-chat-messages');
        if (messages?.lastElementChild) {
            messages.removeChild(messages.lastElementChild);
        }
        
        // Show fallback response
        const fallbackResponse = window.aiAssistant.getFallbackResponse(message, 'physical');
        addHealthChatMessage('ai', fallbackResponse);
    } finally {
        // Re-enable input
        input.disabled = false;
        input.focus();
    }
}

// Enhanced message display with typing effect
async function addMentalChatMessageWithTyping(sender, message) {
    return addChatMessageWithTyping('mental-chat-messages', sender, message, 'var(--gradient-mental)');
}

async function addHealthChatMessageWithTyping(sender, message) {
    return addChatMessageWithTyping('health-chat-messages', sender, message, 'var(--gradient-health)');
}

async function addChatMessageWithTyping(containerId, sender, message, avatarBg) {
    const messagesContainer = document.getElementById(containerId);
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
    
    const avatar = sender === 'user' ? 'You' : (containerId.includes('mental') ? 'AI' : 'Dr');
    const finalAvatarBg = sender === 'user' ? 'var(--primary)' : avatarBg;
    
    const messageContentDiv = document.createElement('div');
    messageContentDiv.style.cssText = `
        max-width: 80%; 
        padding: 1rem 1.5rem; 
        border-radius: 16px; 
        word-wrap: break-word; 
        line-height: 1.6;
        ${sender === 'user' ? 
            'background: var(--primary); color: white; border-bottom-right-radius: 4px;' : 
            'background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px;'
        }
    `;
    
    messageElement.innerHTML = `
        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${finalAvatarBg}; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">${avatar}</div>
    `;
    
    messageElement.appendChild(messageContentDiv);
    messagesContainer.appendChild(messageElement);
    
    // Typing effect for AI messages
    if (sender === 'ai') {
        await typeText(messageContentDiv, message, 30); // 30ms delay between characters
    } else {
        messageContentDiv.innerHTML = message;
    }
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Typing animation function
async function typeText(element, text, delay = 50) {
    element.innerHTML = '';
    let i = 0;
    
    return new Promise((resolve) => {
        function typeCharacter() {
            if (i < text.length) {
                // Handle HTML tags properly
                if (text[i] === '<') {
                    const tagEnd = text.indexOf('>', i);
                    if (tagEnd !== -1) {
                        element.innerHTML += text.substring(i, tagEnd + 1);
                        i = tagEnd + 1;
                    } else {
                        element.innerHTML += text[i];
                        i++;
                    }
                } else {
                    element.innerHTML += text[i];
                    i++;
                }
                
                // Auto-scroll as text appears
                const messagesContainer = element.closest('.chat-messages');
                if (messagesContainer) {
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }
                
                setTimeout(typeCharacter, delay);
            } else {
                resolve();
            }
        }
        typeCharacter();
    });
}

// Update existing message functions to maintain compatibility
function addMentalChatMessage(sender, message) {
    addChatMessage('mental-chat-messages', sender, message, 'var(--gradient-mental)', 'AI');
}

function addHealthChatMessage(sender, message) {
    addChatMessage('health-chat-messages', sender, message, 'var(--gradient-health)', 'Dr');
}

function addChatMessage(containerId, sender, message, avatarBg, aiName) {
    const messagesContainer = document.getElementById(containerId);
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
    
    const avatar = sender === 'user' ? 'You' : aiName;
    const finalAvatarBg = sender === 'user' ? 'var(--primary)' : avatarBg;
    
    messageElement.innerHTML = `
        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${finalAvatarBg}; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 0.8rem; flex-shrink: 0;">${avatar}</div>
        <div style="max-width: 80%; padding: 1rem 1.5rem; border-radius: 16px; word-wrap: break-word; line-height: 1.6; ${sender === 'user' ? 'background: var(--primary); color: white; border-bottom-right-radius: 4px;' : 'background: var(--surface-2); color: var(--text); border-bottom-left-radius: 4px;'}">${message}</div>
    `;
    
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}