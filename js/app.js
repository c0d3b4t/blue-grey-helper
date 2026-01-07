// Blue & Grey Helper - Main Application

/**
 * Initialize the application
 */
async function initApp() {
    console.log('🎵 Blue & Grey Helper - Initializing...');

    try {
        // Step 1: Initialize Supabase
        const supabaseConnected = initSupabase();
        if (supabaseConnected) {
            console.log('✅ Supabase connected');
        } else {
            console.log('⚠️  Running in offline mode');
        }

        // Step 2: Load word list
        console.log('📚 Loading word list...');
        await initializeWordList();
        console.log('✅ Word list loaded');

        // Step 3: Initialize UI
        console.log('🎨 Initializing UI...');
        initializeUI();
        console.log('✅ UI initialized');

        // Step 4: Get initial suggestions
        console.log('💡 Getting suggestions...');
        await updateSuggestions();
        console.log('✅ Suggestions ready');

        // Step 5: Update stats
        await updateStats();

        // Display word list stats
        const stats = getWordListStats();
        console.log(`📊 Word List Stats:`, stats);

        // Display cache stats
        const cacheStats = getCacheStats();
        console.log(`💾 Cache Stats:`, cacheStats);

        console.log('✨ Blue & Grey Helper ready!');

        // Show the page
        document.body.classList.add('loaded');

        // Welcome message
        showWelcomeMessage();

    } catch (error) {
        logError('initApp', error);
        document.body.classList.add('loaded'); // Show page even on error
        showToast('Error initializing app. Please refresh the page.', 5000);
    }
}

/**
 * Show welcome message
 */
function showWelcomeMessage() {
    const game = getCurrentGame();
    if (game.attempts === 0) {
        setTimeout(() => {
            showToast('Welcome to Blue & Grey Helper! 💜 Enter your first guess to get started.', 4000);
        }, 500);
    } else {
        setTimeout(() => {
            showToast(`Welcome back! You have ${game.attempts} guess${game.attempts !== 1 ? 'es' : ''} so far.`, 3000);
        }, 500);
    }
}

/**
 * Handle app errors
 */
window.addEventListener('error', (event) => {
    logError('Global Error', event.error);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
    logError('Unhandled Promise Rejection', event.reason);
});

/**
 * Initialize app when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    // DOM already loaded
    initApp();
}

// Export for debugging
window.BlueGreyHelper = {
    // State
    getCurrentGame,
    resetGame,
    getGameStats,

    // Words
    getAllWords,
    getWordsByCategory,
    searchWords,
    getWordListStats,

    // Solver
    getSuggestions,
    getOptimalFirstGuess,
    getStartingOptions,
    getCacheStats,

    // Supabase
    refreshWordCache,
    getGlobalStats,

    // UI
    updateSuggestions,
    updateStats,

    // Utils
    logError,
    showToast
};

console.log('🎵 Blue & Grey Helper loaded. Access via window.BlueGreyHelper');
