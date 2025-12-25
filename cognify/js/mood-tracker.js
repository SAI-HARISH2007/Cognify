// js/mood-tracker.js - Mood Analytics and Tracking

class MoodTracker {
    constructor(app) {
        this.app = app;
        this.chart = null;
    }

    render() {
        return `
            ${this.renderAnalyticsHeader()}
            ${this.renderMoodChart()}
            ${this.renderAnalyticsGrid()}
            ${this.renderInsights()}
        `;
    }

    renderAnalyticsHeader() {
        const totalEntries = this.app.moodData.length;
        const averageMood = this.app.getMoodAverage(30);
        const streak = this.app.calculateStreak(this.app.moodData);

        return `
            <div class="analytics-header card" style="background: var(--gradient-primary); color: white; text-align: center; position: relative; overflow: hidden;">
                <div style="position: absolute; top: 0; right: 0; font-size: 8rem; opacity: 0.1;">📊</div>
                <div style="position: relative; z-index: 2;">
                    <h2 style="margin-bottom: 0.5rem; font-size: 2.2rem; font-weight: 700;">📊 Health Analytics</h2>
                    <p style="opacity: 0.9; font-size: 1.1rem;">Track your wellness journey with detailed insights</p>
                    <div style="margin-top: 1rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${totalEntries}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Total Entries</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${averageMood.toFixed(1)}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">30-Day Average</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: bold;">${streak}</div>
                            <div style="opacity: 0.8; font-size: 0.9rem;">Day Streak</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderMoodChart() {
        return `
            <div class="card">
                <div class="card-header">
                    <span class="card-icon">📈</span>
                    <div>
                        <h3 class="card-title">Mood Trends Over Time</h3>
                        <p class="card-subtitle">Track your emotional wellness journey</p>
                    </div>
                </div>
                
                <div class="chart-container" style="height: 400px; position: relative;">
                    <canvas id="moodChart" style="max-width: 100%; max-height: 100%;"></canvas>
                </div>
                
                <div class="chart-legend" style="margin-top: 1rem; display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="width: 12px; height: 12px; background: #ef4444; border-radius: 50%;"></div>
                        <span style="font-size: 0.9rem;">Poor (1-2)</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="width: 12px; height: 12px; background: #f59e0b; border-radius: 50%;"></div>
                        <span style="font-size: 0.9rem;">Neutral (3)</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <div style="width: 12px; height: 12px; background: #10b981; border-radius: 50%;"></div>
                        <span style="font-size: 0.9rem;">Good (4-5)</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderAnalyticsGrid() {
        const moodStats = this.calculateMoodStats();
        
        return `
            <div class="analytics-grid grid grid-4">
                <div class="stat-card card">
                    <div style="text-align: center;">
                        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${moodStats.mostCommonEmoji}</div>
                        <div class="stat-value" style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${moodStats.mostCommonMood}</div>
                        <div class="stat-label" style="color: var(--text-secondary); font-size: 0.9rem;">Most Common Mood</div>
                    </div>
                </div>
                
                <div class="stat-card card">
                    <div style="text-align: center;">
                        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">${moodStats.trendEmoji}</div>
                        <div class="stat-value" style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${moodStats.trendText}</div>
                        <div class="stat-label" style="color: var(--text-secondary); font-size: 0.9rem;">7-Day Trend</div>
                    </div>
                </div>
                
                <div class="stat-card card">
                    <div style="text-align: center;">
                        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📅</div>
                        <div class="stat-value" style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${moodStats.consistency}%</div>
                        <div class="stat-label" style="color: var(--text-secondary); font-size: 0.9rem;">Consistency</div>
                    </div>
                </div>
                
                <div class="stat-card card">
                    <div style="text-align: center;">
                        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">⭐</div>
                        <div class="stat-value" style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${moodStats.goodDays}</div>
                        <div class="stat-label" style="color: var(--text-secondary); font-size: 0.9rem;">Good Days (4-5)</div>
                    </div>
                </div>
            </div>
        `;
    }

    renderInsights() {
        const insights = this.generateInsights();
        
        return `
            <div class="insights-section grid grid-2">
                <div class="card">
                    <div class="card-header">
                        <span class="card-icon">💡</span>
                        <div>
                            <h3 class="card-title">Personal Insights</h3>
                            <p class="card-subtitle">AI-generated observations about your wellness</p>
                        </div>
                    </div>
                    
                    <div class="insights-list">
                        ${insights.map(insight => `
                            <div class="insight-item" style="padding: 1rem; margin-bottom: 1rem; background: var(--surface-2); border-radius: 8px; border-left: 4px solid var(--primary);">
                                <div style="font-weight: 600; margin-bottom: 0.5rem;">${insight.title}</div>
                                <div style="color: var(--text-secondary); font-size: 0.9rem;">${insight.description}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <span class="card-icon">🎯</span>
                        <div>
                            <h3 class="card-title">Recommendations</h3>
                            <p class="card-subtitle">Personalized suggestions for better wellness</p>
                        </div>
                    </div>
                    
                    <div class="recommendations-list">
                        ${this.generateRecommendations().map(rec => `
                            <div class="recommendation-item" style="padding: 1rem; margin-bottom: 1rem; background: var(--surface-2); border-radius: 8px; border-left: 4px solid var(--success);">
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                                    <span style="font-size: 1.2rem;">${rec.icon}</span>
                                    <div style="font-weight: 600;">${rec.title}</div>
                                </div>
                                <div style="color: var(--text-secondary); font-size: 0.9rem;">${rec.description}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    initialize() {
        this.createMoodChart();
    }

    createMoodChart() {
        // Wait for Chart.js to load
        if (typeof Chart === 'undefined') {
            setTimeout(() => this.createMoodChart(), 100);
            return;
        }

        const canvas = document.getElementById('moodChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Prepare data for last 30 days
        const sortedData = this.app.moodData
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(-30);

        const labels = sortedData.map(entry => {
            const date = new Date(entry.date);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });

        const data = sortedData.map(entry => entry.mood);

        // Color points based on mood value
        const pointColors = data.map(mood => {
            if (mood <= 2) return '#ef4444'; // Red for poor
            if (mood === 3) return '#f59e0b'; // Orange for neutral
            return '#10b981'; // Green for good
        });

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Mood Rating',
                    data: data,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: pointColors,
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5,
                        min: 0,
                        ticks: {
                            stepSize: 1,
                            callback: function(value) {
                                const moodLabels = {
                                    0: '',
                                    1: '😢 Poor',
                                    2: '😔 Low', 
                                    3: '😐 Okay',
                                    4: '😊 Good',
                                    5: '😄 Great'
                                };
                                return moodLabels[value] || '';
                            },
                            color: 'var(--text-secondary)'
                        },
                        grid: {
                            color: 'var(--border)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'var(--text-secondary)'
                        },
                        grid: {
                            color: 'var(--border)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            title: function(context) {
                                const index = context[0].dataIndex;
                                const entry = sortedData[index];
                                return new Date(entry.date).toLocaleDateString('en-US', { 
                                    weekday: 'long',
                                    year: 'numeric', 
                                    month: 'long', 
                                    day: 'numeric' 
                                });
                            },
                            label: function(context) {
                                const moods = {
                                    1: 'Very Poor 😢',
                                    2: 'Poor 😔', 
                                    3: 'Neutral 😐',
                                    4: 'Good 😊',
                                    5: 'Excellent 😄'
                                };
                                return `Mood: ${moods[context.parsed.y]} (${context.parsed.y}/5)`;
                            },
                            afterLabel: function(context) {
                                const index = context.dataIndex;
                                const entry = sortedData[index];
                                return entry.note ? `Note: ${entry.note}` : '';
                            }
                        }
                    }
                }
            }
        });
    }

    calculateMoodStats() {
        if (this.app.moodData.length === 0) {
            return {
                mostCommonMood: 'No data',
                mostCommonEmoji: '😐',
                trendText: 'No trend',
                trendEmoji: '➡️',
                consistency: 0,
                goodDays: 0
            };
        }

        // Calculate most common mood
        const moodCounts = {};
        this.app.moodData.forEach(entry => {
            moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
        });

        const mostCommonMoodValue = Object.keys(moodCounts).reduce((a, b) => 
            moodCounts[a] > moodCounts[b] ? a : b
        );

        const moodEmojis = { 1: '😢', 2: '😔', 3: '😐', 4: '😊', 5: '😄' };
        const moodTexts = { 1: 'Poor', 2: 'Low', 3: 'Okay', 4: 'Good', 5: 'Great' };

        // Calculate 7-day trend
        const recent7Days = this.app.moodData
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 7);

        const previous7Days = this.app.moodData
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(7, 14);

        let trendText = 'Stable';
        let trendEmoji = '➡️';

        if (recent7Days.length >= 3 && previous7Days.length >= 3) {
            const recentAvg = recent7Days.reduce((sum, entry) => sum + entry.mood, 0) / recent7Days.length;
            const previousAvg = previous7Days.reduce((sum, entry) => sum + entry.mood, 0) / previous7Days.length;
            
            if (recentAvg > previousAvg + 0.3) {
                trendText = 'Improving';
                trendEmoji = '📈';
            } else if (recentAvg < previousAvg - 0.3) {
                trendText = 'Declining';
                trendEmoji = '📉';
            }
        }

        // Calculate consistency (entries in last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const recentEntries = this.app.moodData.filter(entry => 
            new Date(entry.date) >= thirtyDaysAgo
        ).length;

        const consistency = Math.round((recentEntries / 30) * 100);

        // Calculate good days
        const goodDays = this.app.moodData.filter(entry => entry.mood >= 4).length;

        return {
            mostCommonMood: moodTexts[mostCommonMoodValue],
            mostCommonEmoji: moodEmojis[mostCommonMoodValue],
            trendText,
            trendEmoji,
            consistency,
            goodDays
        };
    }

    generateInsights() {
        const insights = [];
        const data = this.app.moodData;

        if (data.length < 7) {
            insights.push({
                title: 'Getting Started',
                description: 'Keep logging your mood daily to unlock personalized insights and trends!'
            });
            return insights;
        }

        // Analyze patterns
        const recentWeek = data.slice(-7);
        const avgMood = recentWeek.reduce((sum, entry) => sum + entry.mood, 0) / recentWeek.length;

        if (avgMood >= 4) {
            insights.push({
                title: 'Great Week!',
                description: 'Your mood has been consistently positive this week. Keep up whatever you\'re doing!'
            });
        } else if (avgMood <= 2.5) {
            insights.push({
                title: 'Challenging Times',
                description: 'You\'ve had some difficult days recently. Consider reaching out to someone you trust or trying our wellness tools.'
            });
        }

        // Check for consistency
        if (data.length >= 14) {
            const consistency = (data.length / 30) * 100;
            if (consistency >= 70) {
                insights.push({
                    title: 'Consistent Tracking',
                    description: 'Great job staying consistent with mood logging! This helps identify patterns and trends.'
                });
            }
        }

        // Check for improvement
        const firstHalf = data.slice(0, Math.floor(data.length / 2));
        const secondHalf = data.slice(Math.floor(data.length / 2));
        
        if (firstHalf.length >= 5 && secondHalf.length >= 5) {
            const firstAvg = firstHalf.reduce((sum, entry) => sum + entry.mood, 0) / firstHalf.length;
            const secondAvg = secondHalf.reduce((sum, entry) => sum + entry.mood, 0) / secondHalf.length;
            
            if (secondAvg > firstAvg + 0.5) {
                insights.push({
                    title: 'Positive Progress',
                    description: 'Your overall mood has been improving over time. You\'re making great progress!'
                });
            }
        }

        return insights.length > 0 ? insights : [{
            title: 'Keep Going',
            description: 'Continue tracking your mood to discover patterns and insights about your mental wellness.'
        }];
    }

    generateRecommendations() {
        const avgMood = this.app.getMoodAverage(7);
        const recommendations = [];

        if (avgMood < 3) {
            recommendations.push({
                icon: '💬',
                title: 'Talk to Someone',
                description: 'Consider reaching out to friends, family, or our AI support chat for emotional support.'
            });
            recommendations.push({
                icon: '🫁',
                title: 'Try Breathing Exercises',
                description: 'Practice deep breathing or meditation to help manage stress and improve mood.'
            });
        } else if (avgMood < 4) {
            recommendations.push({
                icon: '🚶‍♀️',
                title: 'Get Moving',
                description: 'Regular physical activity can boost mood and energy levels naturally.'
            });
            recommendations.push({
                icon: '🙏',
                title: 'Practice Gratitude',
                description: 'Try our gratitude exercise to focus on positive aspects of your life.'
            });
        } else {
            recommendations.push({
                icon: '📝',
                title: 'Keep It Up',
                description: 'You\'re doing great! Continue with your current wellness practices.'
            });
            recommendations.push({
                icon: '🤝',
                title: 'Share Your Success',
                description: 'Consider sharing your positive habits with others who might benefit.'
            });
        }

        // Always include general recommendations
        recommendations.push({
            icon: '😴',
            title: 'Prioritize Sleep',
            description: 'Maintain a regular sleep schedule for better mental and physical health.'
        });

        return recommendations.slice(0, 3); // Limit to 3 recommendations
    }
}

// Make MoodTracker available globally
window.MoodTracker = MoodTracker;