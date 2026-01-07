// Blue & Grey Helper - Local Storage Management

const STORAGE_PREFIX = 'bts_helper_';

const STORAGE_KEYS = {
    CURRENT_GAME: 'current_game',
    WORD_CACHE: 'word_cache',
    WORD_CACHE_TIME: 'word_cache_time',
    SESSION_ID: 'session_id',
    PREFERENCES: 'preferences'
};

/**
 * Storage Manager Class
 */
class StorageManager {
    constructor(prefix = STORAGE_PREFIX) {
        this.prefix = prefix;
    }

    /**
     * Get full key with prefix
     */
    _getKey(key) {
        return `${this.prefix}${key}`;
    }

    /**
     * Set item in localStorage
     */
    set(key, value) {
        try {
            const fullKey = this._getKey(key);
            const serialized = JSON.stringify(value);
            localStorage.setItem(fullKey, serialized);
            return true;
        } catch (error) {
            logError('Storage.set', error);
            return false;
        }
    }

    /**
     * Get item from localStorage
     */
    get(key, defaultValue = null) {
        try {
            const fullKey = this._getKey(key);
            const item = localStorage.getItem(fullKey);
            if (item === null) return defaultValue;
            return JSON.parse(item);
        } catch (error) {
            logError('Storage.get', error);
            return defaultValue;
        }
    }

    /**
     * Remove item from localStorage
     */
    remove(key) {
        try {
            const fullKey = this._getKey(key);
            localStorage.removeItem(fullKey);
            return true;
        } catch (error) {
            logError('Storage.remove', error);
            return false;
        }
    }

    /**
     * Clear all items with prefix
     */
    clear() {
        try {
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));
            return true;
        } catch (error) {
            logError('Storage.clear', error);
            return false;
        }
    }

    /**
     * Get storage size in bytes
     */
    getSize() {
        let size = 0;
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    const value = localStorage.getItem(key);
                    size += key.length + (value ? value.length : 0);
                }
            }
        } catch (error) {
            logError('Storage.getSize', error);
        }
        return size;
    }

    /**
     * Get storage size in human-readable format
     */
    getSizeFormatted() {
        const bytes = this.getSize();
        if (bytes < 1024) return bytes + ' bytes';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }

    /**
     * Check if storage is available
     */
    isAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (error) {
            return false;
        }
    }
}

/**
 * Game State Storage Helpers
 */
const GameStorage = {
    /**
     * Save current game state
     */
    saveGame(gameState) {
        return storage.set(STORAGE_KEYS.CURRENT_GAME, gameState);
    },

    /**
     * Load current game state
     */
    loadGame() {
        return storage.get(STORAGE_KEYS.CURRENT_GAME, null);
    },

    /**
     * Clear current game
     */
    clearGame() {
        return storage.remove(STORAGE_KEYS.CURRENT_GAME);
    },

    /**
     * Check if game exists
     */
    hasGame() {
        return storage.get(STORAGE_KEYS.CURRENT_GAME) !== null;
    }
};

/**
 * Word Cache Storage Helpers
 */
const WordCacheStorage = {
    /**
     * Save word cache
     */
    saveCache(words) {
        storage.set(STORAGE_KEYS.WORD_CACHE, words);
        storage.set(STORAGE_KEYS.WORD_CACHE_TIME, Date.now());
        return true;
    },

    /**
     * Load word cache
     */
    loadCache() {
        return storage.get(STORAGE_KEYS.WORD_CACHE, []);
    },

    /**
     * Get cache timestamp
     */
    getCacheTime() {
        return storage.get(STORAGE_KEYS.WORD_CACHE_TIME, 0);
    },

    /**
     * Check if cache is expired (24 hours default)
     */
    isCacheExpired(maxAge = 24 * 60 * 60 * 1000) {
        const cacheTime = this.getCacheTime();
        return isCacheExpired(cacheTime, maxAge);
    },

    /**
     * Clear word cache
     */
    clearCache() {
        storage.remove(STORAGE_KEYS.WORD_CACHE);
        storage.remove(STORAGE_KEYS.WORD_CACHE_TIME);
        return true;
    }
};

/**
 * Preferences Storage Helpers
 */
const PreferencesStorage = {
    /**
     * Get all preferences
     */
    getAll() {
        return storage.get(STORAGE_KEYS.PREFERENCES, {
            showKeyboard: isMobile(),
            autoSubmit: false,
            soundEnabled: false
        });
    },

    /**
     * Get single preference
     */
    get(key, defaultValue = null) {
        const prefs = this.getAll();
        return prefs[key] !== undefined ? prefs[key] : defaultValue;
    },

    /**
     * Set single preference
     */
    set(key, value) {
        const prefs = this.getAll();
        prefs[key] = value;
        return storage.set(STORAGE_KEYS.PREFERENCES, prefs);
    },

    /**
     * Set multiple preferences
     */
    setMultiple(updates) {
        const prefs = this.getAll();
        Object.assign(prefs, updates);
        return storage.set(STORAGE_KEYS.PREFERENCES, prefs);
    }
};

// Create global storage instance
const storage = new StorageManager();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        storage,
        StorageManager,
        GameStorage,
        WordCacheStorage,
        PreferencesStorage,
        STORAGE_KEYS
    };
}
