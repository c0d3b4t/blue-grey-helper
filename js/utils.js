// Blue & Grey Helper - Utility Functions

/**
 * Validate if a word is exactly 5 letters
 */
function isValidWord(word) {
    return word && word.length === 5 && /^[A-Z]+$/i.test(word);
}

/**
 * Normalize word to uppercase
 */
function normalizeWord(word) {
    return word.trim().toUpperCase();
}

/**
 * Check if word has all unique letters
 */
function hasUniqueLetters(word) {
    return new Set(word).size === word.length;
}

/**
 * Get or create anonymous session ID
 */
function getOrCreateSessionId() {
    let sessionId = localStorage.getItem('bts_helper_session_id');
    if (!sessionId) {
        sessionId = generateUUID();
        localStorage.setItem('bts_helper_session_id', sessionId);
    }
    return sessionId;
}

/**
 * Generate a simple UUID v4
 */
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

/**
 * Delay function for async operations
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Format number with commas
 */
function formatNumber(num) {
    return num.toLocaleString();
}

/**
 * Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Deep clone object
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Get letter frequency in a list of words
 */
function getLetterFrequency(words) {
    const freq = {};
    words.forEach(word => {
        [...word].forEach(letter => {
            freq[letter] = (freq[letter] || 0) + 1;
        });
    });
    return freq;
}

/**
 * Calculate percentage
 */
function getPercentage(part, total) {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
}

/**
 * Shuffle array (Fisher-Yates)
 */
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Get random item from array
 */
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * Check if cache is expired (default: 24 hours)
 */
function isCacheExpired(timestamp, maxAge = 24 * 60 * 60 * 1000) {
    if (!timestamp) return true;
    return Date.now() - timestamp > maxAge;
}

/**
 * Format timestamp to readable date
 */
function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Show toast notification (simple implementation)
 */
function showToast(message, duration = 3000) {
    // Create toast element if it doesn't exist
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--surface-light);
            color: var(--text-primary);
            padding: 12px 24px;
            border-radius: 8px;
            border: 1px solid var(--border);
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s;
            max-width: 90%;
            text-align: center;
        `;
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.opacity = '1';

    setTimeout(() => {
        toast.style.opacity = '0';
    }, duration);
}

/**
 * Log error to console with context
 */
function logError(context, error) {
    console.error(`[${context}]`, error);
}

/**
 * Check if running on mobile device
 */
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Export utilities
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isValidWord,
        normalizeWord,
        hasUniqueLetters,
        getOrCreateSessionId,
        generateUUID,
        delay,
        formatNumber,
        debounce,
        deepClone,
        getLetterFrequency,
        getPercentage,
        shuffleArray,
        getRandomItem,
        isCacheExpired,
        formatDate,
        showToast,
        logError,
        isMobile
    };
}
