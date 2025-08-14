// Configuration file for Neural Nexus
// Copy this file to config.js and add your API key

const config = {
    // Your Google Gemini API Key
    // Get one from: https://makersuite.google.com/app/apikey
    GEMINI_API_KEY: 'YOUR_API_KEY_HERE',
    
    // Default settings
    DEFAULT_TEMPERATURE: 0.7,
    DEFAULT_MAX_TOKENS: 1000
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = config;
}
