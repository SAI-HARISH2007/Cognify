# 🧠 CogniFi - Complete Health Companion

A modern, comprehensive health management application that combines physical health monitoring (NutriFitDoc) with mental wellness support through AI-powered assistance.

## 🤖 **NEW: Real AI Integration**

CogniFi now features **genuine AI-powered conversations** using Google's Gemini API:

### 🧠 **Mental Health AI Assistant**
- **Contextual Understanding**: Remembers your conversation and mood history
- **Crisis Detection**: Automatically detects concerning language and provides immediate resources
- **Therapeutic Techniques**: Uses CBT principles, active listening, and validation
- **Personalized Responses**: Tailors advice based on your mood patterns and history
- **Typing Animation**: Realistic conversation flow with character-by-character responses

### 🏥 **Physical Health AI (Dr. CogniFi)**  
- **Medical Knowledge**: Trained on health and wellness information
- **Personalized Advice**: Considers your medications, fitness, and nutrition data
- **Safety First**: Always recommends professional medical consultation when appropriate
- **Medication Support**: Intelligent guidance on adherence and general medication information
- **Holistic Approach**: Integrates physical activity, nutrition, and wellness

### ⚙️ **AI Configuration**
- **API Integration**: Uses Google Gemini Pro model for natural conversations
- **Smart Context**: Maintains conversation history for continuity
- **Safety Settings**: Configured with appropriate content filtering
- **Fallback System**: Graceful degradation if API is unavailable
- **Performance Optimized**: Efficient API calls with proper error handling

## 🌟 Features

### 🏥 Physical Health (NutriFitDoc)
- **Medicine Tracker**: Never miss medications with smart reminders
- **Nutrition Assistant**: AI-powered food analysis and meal planning
- **Fitness Monitoring**: Daily activity goals and progress tracking
- **Health Chat**: 24/7 AI doctor for health questions and guidance
- **Emergency Contacts**: Quick access to medical help

### 🧠 Mental Health
- **AI Therapist**: Compassionate mental health support and crisis detection
- **Mood Tracking**: Daily emotional wellness monitoring with analytics
- **Wellness Tools**: Breathing exercises, meditation, and coping strategies
- **Gratitude Practice**: Positive psychology tools for wellbeing
- **Crisis Resources**: Immediate access to mental health crisis support

### 📊 Health Analytics
- **Mood Trends**: Visual tracking of emotional patterns over time
- **Health Metrics**: Comprehensive progress monitoring
- **Data Export**: Backup and portability of health data

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Installation

1. **Download the files** or clone the repository
2. **Open `index.html`** in your web browser
3. **Start using CogniFi** immediately - no account required!

### File Structure
```
cognifi-app/
├── index.html              # Main application file
├── css/
│   ├── styles.css         # Main application styles
│   └── components.css     # Reusable component styles
├── js/
│   ├── app.js            # Main application logic
│   ├── dashboard.js      # Dashboard functionality
│   ├── physical-health.js # NutriFitDoc features
│   ├── mental-health.js  # Mental wellness features
│   └── mood-tracker.js   # Analytics (to be created)
└── README.md             # This file
```

## 💡 How to Use

### 🏠 Dashboard
- **Quick Health Overview**: See your physical and mental health stats at a glance
- **Mood Check-in**: Log your daily mood with optional notes
- **Quick Actions**: Access key features with one click
- **Daily Tips**: Get personalized wellness recommendations

### 💊 Physical Health (NutriFitDoc)
1. **Add Medicines**: Set up your medication schedule
2. **Medicine Reminders**: Get notifications when it's time to take medication
3. **Food Tracking**: Upload photos for AI nutrition analysis
4. **Activity Logging**: Track steps, workouts, and active minutes
5. **Health Chat**: Ask Dr. CogniFi about health, nutrition, or exercise

### 🧠 Mental Health
1. **Daily Mood Logging**: Rate your mood and add personal notes
2. **AI Support Chat**: Talk to your mental health companion
3. **Wellness Tools**: 
   - 4-7-8 Breathing exercises
   - 5-minute guided meditation
   - Gratitude practice
   - Coping strategies for stress/anxiety
4. **Crisis Support**: Immediate access to mental health resources

### 📊 Analytics
- View mood trends over time
- Track medication adherence
- Monitor fitness progress
- Export your data for backup

## 🛡️ Privacy & Security

- **Local Storage**: All data stays on your device
- **No Account Required**: Use anonymously without registration
- **Data Control**: Export, import, or delete your data anytime
- **HIPAA Considerations**: While not HIPAA compliant, designed with privacy in mind

## 🎨 Customization

### Themes
- Light and dark mode support
- Automatic theme switching
- Customizable color schemes in CSS variables

### Adding Features
The modular architecture makes it easy to extend:

1. **New Health Modules**: Add to `js/` directory
2. **Custom Styles**: Extend `css/components.css`
3. **Additional Pages**: Follow the existing page structure

## 🔧 Configuration

### Medicine Reminders
```javascript
// Add to physical-health.js
const newMedicine = {
    name: "Medicine Name",
    time: "14:00", // 24-hour format
    description: "After lunch",
    frequency: "daily"
};
```

### Custom Affirmations
```javascript
// Add to mental-health.js wellnessTools.affirmations array
"Your custom affirmation here"
```

## 🧪 Development

### Adding New Features

1. **Create New Component**:
```javascript
class NewFeature {
    constructor(app) {
        this.app = app;
    }
    
    render() {
        return `<div class="card">New Feature Content</div>`;
    }
    
    initialize() {
        // Setup event listeners and functionality
    }
}
```

2. **Add to Navigation** (index.html):
```html
<div class="nav-item" onclick="loadPage('new-feature')">
    <span class="icon">🆕</span>
    <span>New Feature</span>
</div>
```

3. **Register in App** (app.js):
```javascript
case 'new-feature':
    pageContent = await this.loadNewFeatureContent();
    break;
```

### Testing

- Test on multiple browsers and devices
- Verify offline functionality
- Test data persistence across browser sessions
- Validate responsive design at different screen sizes

## 🎯 Roadmap

### Planned Features

- [ ] **Wearable Integration**: Connect with fitness trackers
- [ ] **Doctor Sharing**: Export reports for healthcare providers
- [ ] **Medication Database**: Drug interaction checker
- [ ] **Advanced Analytics**: Predictive health insights
- [ ] **Social Support**: Anonymous peer support groups
- [ ] **Telehealth Integration**: Video calls with healthcare providers

### Version History

- **v1.0.0** (Current): Core health tracking and AI support
- **v0.9.0**: Beta release with basic features
- **v0.8.0**: Initial prototype

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Bug Reports
1. Check existing issues first
2. Provide detailed steps to reproduce
3. Include browser and device information
4. Add screenshots if applicable

### Feature Requests
1. Describe the feature clearly
2. Explain the use case and benefits
3. Consider privacy and security implications
4. Suggest implementation approach

### Code Contributions
1. Fork the repository
2. Create a feature branch
3. Follow existing code style
4. Test thoroughly
5. Submit pull request with clear description

## 📋 Browser Compatibility

| Browser | Version | Status |
|---------|---------|---------|
| Chrome | 80+ | ✅ Fully Supported |
| Firefox | 75+ | ✅ Fully Supported |
| Safari | 13+ | ✅ Fully Supported |
| Edge | 80+ | ✅ Fully Supported |
| Opera | 67+ | ✅ Fully Supported |

## 🆘 Troubleshooting

### Common Issues

**Data Not Saving**
- Check if browser allows local storage
- Clear browser cache and reload
- Try incognito/private mode

**Notifications Not Working**
- Enable notifications in browser settings
- Check if site permissions allow notifications
- Reload the page after enabling permissions

**Chat Not Responding**
- Check internet connection for AI responses
- Clear browser cache
- Try refreshing the page

**Mobile Display Issues**
- Update to latest browser version
- Clear mobile browser cache
- Try landscape/portrait orientation

## 🔐 Security Considerations

### Data Protection
- All health data stored locally on device
- No data transmitted to external servers
- Use HTTPS when hosting publicly
- Regular browser updates recommended

### Best Practices
- Don't use on shared/public computers
- Log out of browser on shared devices
- Regular data backups recommended
- Keep browser updated for security patches

## 📞 Support & Resources

### Mental Health Crisis Resources
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text HOME to 741741
- **International**: Visit findahelpline.com

### Medical Disclaimers
⚠️ **Important**: CogniFi is not a substitute for professional medical care. Always consult healthcare providers for:
- Medical diagnosis and treatment
- Medication changes or concerns
- Mental health crises
- Emergency medical situations

### Technical Support
- Check browser console for error messages
- Try different browser if issues persist
- Clear cache and cookies
- Disable browser extensions to test conflicts

## 🌍 Accessibility

CogniFi is designed to be accessible to users with disabilities:

- **Screen Readers**: Semantic HTML and ARIA labels
- **Keyboard Navigation**: Full keyboard support
- **High Contrast**: Dark mode for visual comfort
- **Font Scaling**: Responsive text sizing
- **Color Blind Friendly**: Color and text indicators

## 📜 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 CogniFi Health Companion

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- **Mental Health Organizations**: For guidance on crisis support resources
- **Healthcare Professionals**: For input on medical tracking features
- **Open Source Community**: For inspiration and best practices
- **Beta Testers**: For valuable feedback and bug reports

## 📬 Contact

For questions, feedback, or collaboration:

- **Project Repository**: [GitHub Repository Link]
- **Issue Tracker**: [GitHub Issues Link]
- **Documentation**: [Project Documentation Link]

---

**Made with ❤️ for better health and wellbeing**

*CogniFi - Your Complete Health Companion*