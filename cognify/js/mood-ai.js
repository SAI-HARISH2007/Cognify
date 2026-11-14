// js/mood-ai.js - Local TensorFlow.js Model for Mood Prediction

class MoodAI {
    constructor() {
        this.model = null;
        this.vocab = {};
        this.vocabSize = 1000;
        this.maxLen = 20;
        this.isTraining = false;
        this.ready = false;
        
        // Initialize
        this.init();
    }

    async init() {
        console.log('Initializing Mood AI...');
        try {
            // Try to load existing model
            this.model = await tf.loadLayersModel('localstorage://mood-model');
            this.loadVocab();
            this.ready = true;
            console.log('Mood AI model loaded from storage');
        } catch (e) {
            console.log('No existing model found, creating new one');
            this.createModel();
        }
    }

    createModel() {
        this.model = tf.sequential();
        
        // Simple Bag-of-Words / Dense approach for small data
        // Input: Vector of vocabSize (multi-hot encoding)
        this.model.add(tf.layers.dense({
            inputShape: [this.vocabSize],
            units: 32,
            activation: 'relu',
            kernelRegularizer: tf.regularizers.l2({l2: 0.01})
        }));
        
        this.model.add(tf.layers.dropout({rate: 0.2}));
        
        this.model.add(tf.layers.dense({
            units: 16,
            activation: 'relu'
        }));
        
        this.model.add(tf.layers.dense({
            units: 1, // Predict mood score 1-5
            activation: 'linear' 
        }));

        this.model.compile({
            optimizer: tf.train.adam(0.01),
            loss: 'meanSquaredError',
            metrics: ['mse']
        });
        
        this.ready = true;
        console.log('New Mood AI model created');
    }

    // Simple tokenizer and vectorizer
    tokenize(text) {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(w => w.length > 2);
    }

    textToVector(text) {
        const tokens = this.tokenize(text);
        const buffer = tf.buffer([1, this.vocabSize]);
        
        tokens.forEach(word => {
            if (this.vocab[word]) {
                buffer.set(1, 0, this.vocab[word]);
            }
        });
        
        return buffer.toTensor();
    }

    updateVocab(texts) {
        const wordCounts = {};
        texts.forEach(text => {
            const tokens = this.tokenize(text);
            tokens.forEach(word => {
                wordCounts[word] = (wordCounts[word] || 0) + 1;
            });
        });

        // Sort by frequency and take top vocabSize
        const sortedWords = Object.keys(wordCounts)
            .sort((a, b) => wordCounts[b] - wordCounts[a])
            .slice(0, this.vocabSize - 1); // Reserve 0 for unknown

        this.vocab = {};
        sortedWords.forEach((word, i) => {
            this.vocab[word] = i + 1; // 1-based index
        });
        
        this.saveVocab();
    }

    saveVocab() {
        localStorage.setItem('cognifi_ai_vocab', JSON.stringify(this.vocab));
    }

    loadVocab() {
        const saved = localStorage.getItem('cognifi_ai_vocab');
        if (saved) {
            this.vocab = JSON.parse(saved);
        }
    }

    async train(moodData) {
        if (!moodData || moodData.length < this.minSamples) {
            return { success: false, message: `Need at least ${this.minSamples} entries to train (have ${moodData ? moodData.length : 0})` };
        }

        this.isTraining = true;
        console.log('Starting training with', moodData.length, 'samples');

        // Prepare data
        const validEntries = moodData.filter(entry => entry.note && entry.note.length > 2);
        
        if (validEntries.length < 5) {
            this.isTraining = false;
            return { success: false, message: 'Need more entries with notes to train' };
        }

        // Update vocabulary based on all notes
        this.updateVocab(validEntries.map(e => e.note));

        // Create tensors
        const inputs = [];
        const labels = [];

        validEntries.forEach(entry => {
            // Vectorize text
            const tokens = this.tokenize(entry.note);
            const vector = new Array(this.vocabSize).fill(0);
            tokens.forEach(word => {
                if (this.vocab[word]) vector[this.vocab[word]] = 1;
            });
            inputs.push(vector);
            labels.push(entry.mood);
        });

        const xs = tf.tensor2d(inputs);
        const ys = tf.tensor2d(labels, [labels.length, 1]);

        // Train
        try {
            const history = await this.model.fit(xs, ys, {
                epochs: 50,
                batchSize: 8,
                shuffle: true,
                callbacks: {
                    onEpochEnd: (epoch, logs) => {
                        console.log(`Epoch ${epoch}: loss = ${logs.loss.toFixed(4)}`);
                    }
                }
            });

            // Save model
            await this.model.save('localstorage://mood-model');
            
            // Cleanup tensors
            xs.dispose();
            ys.dispose();
            
            this.isTraining = false;
            return { 
                success: true, 
                message: 'Training complete!', 
                loss: history.history.loss[history.history.loss.length - 1] 
            };
        } catch (error) {
            console.error('Training error:', error);
            this.isTraining = false;
            return { success: false, message: 'Training failed: ' + error.message };
        }
    }

    async predict(text) {
        if (!this.ready || !text || text.length < 3) return null;
        
        // If vocab is empty (new user), we can't predict
        if (Object.keys(this.vocab).length === 0) return null;

        const inputTensor = this.textToVector(text);
        
        try {
            const prediction = this.model.predict(inputTensor);
            const value = (await prediction.data())[0];
            
            inputTensor.dispose();
            prediction.dispose();
            
            // Clamp between 1 and 5
            return Math.max(1, Math.min(5, value));
        } catch (error) {
            console.error('Prediction error:', error);
            return null;
        }
    }
}

// Initialize global instance
window.moodAI = new MoodAI();
