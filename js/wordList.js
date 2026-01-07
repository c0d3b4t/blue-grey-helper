// Blue & Grey Helper - Word List Management

// Global word list
let wordList = [];
let isInitialized = false;

/**
 * Initialize word list from Supabase or cache
 */
async function initializeWordList() {
    if (isInitialized && wordList.length > 0) {
        console.log('Word list already initialized');
        return wordList;
    }

    try {
        console.log('Initializing word list...');

        // Try to fetch from Supabase (with caching)
        const words = await fetchWordList();

        if (!words || words.length === 0) {
            console.warn('No words loaded, using fallback list');
            wordList = getFallbackWordList();
        } else {
            wordList = words;
        }

        // Initialize solver with word list
        initializeSolver(wordList);

        isInitialized = true;
        console.log(`Word list initialized: ${wordList.length} words`);

        return wordList;
    } catch (error) {
        logError('initializeWordList', error);
        wordList = getFallbackWordList();
        initializeSolver(wordList);
        isInitialized = true;
        return wordList;
    }
}

/**
 * Get all words
 */
function getAllWords() {
    return wordList;
}

/**
 * Get words by category
 */
function getWordsByCategory(category) {
    return wordList.filter(w => w.category === category);
}

/**
 * Get all categories
 */
function getCategories() {
    const categories = new Set(wordList.map(w => w.category));
    return Array.from(categories).sort();
}

/**
 * Search words by partial match
 */
function searchWords(query) {
    const normalized = normalizeWord(query);
    return wordList.filter(w =>
        w.word.includes(normalized) ||
        w.category.toLowerCase().includes(query.toLowerCase())
    );
}

/**
 * Check if word exists in list
 */
function wordExists(word) {
    const normalized = normalizeWord(word);
    return wordList.some(w => w.word === normalized);
}

/**
 * Get word details
 */
function getWordDetails(word) {
    const normalized = normalizeWord(word);
    return wordList.find(w => w.word === normalized);
}

/**
 * Get random word (for testing)
 */
function getRandomWord() {
    return getRandomItem(wordList);
}

/**
 * Fallback word list (used if Supabase is unavailable)
 */
function getFallbackWordList() {
    return [
        // Members & Related
        { word: 'JIMIN', frequency: 10, category: 'member' },
        { word: 'JHOPE', frequency: 10, category: 'member' },
        { word: 'MOCHI', frequency: 8, category: 'member' },
        { word: 'AGUST', frequency: 9, category: 'member' },

        // Albums & Songs
        { word: 'WINGS', frequency: 10, category: 'album' },
        { word: 'PROOF', frequency: 9, category: 'album' },
        { word: 'BEGIN', frequency: 8, category: 'song' },
        { word: 'AWAKE', frequency: 8, category: 'song' },
        { word: 'FIRST', frequency: 7, category: 'song' },
        { word: 'BLOOD', frequency: 8, category: 'song' },
        { word: 'SWEAT', frequency: 8, category: 'song' },
        { word: 'TEARS', frequency: 8, category: 'song' },
        { word: 'FESTA', frequency: 9, category: 'event' },
        { word: 'INTRO', frequency: 7, category: 'song' },
        { word: 'OUTRO', frequency: 7, category: 'song' },

        // Locations
        { word: 'SEOUL', frequency: 9, category: 'location' },
        { word: 'DAEGU', frequency: 8, category: 'location' },
        { word: 'BUSAN', frequency: 8, category: 'location' },
        { word: 'KOREA', frequency: 9, category: 'location' },

        // Korean Words
        { word: 'HYUNG', frequency: 7, category: 'korean' },
        { word: 'NOONA', frequency: 7, category: 'korean' },
        { word: 'UNNIE', frequency: 7, category: 'korean' },
        { word: 'SAENG', frequency: 6, category: 'korean' },
        { word: 'BORAH', frequency: 8, category: 'army' },

        // ARMY/Fandom
        { word: 'BOMBS', frequency: 8, category: 'army' },
        { word: 'TWEET', frequency: 6, category: 'army' },
        { word: 'SELCA', frequency: 7, category: 'army' },
        { word: 'VLIVE', frequency: 7, category: 'army' },

        // Concepts
        { word: 'HEART', frequency: 9, category: 'concept' },
        { word: 'WORLD', frequency: 9, category: 'concept' },
        { word: 'PEACE', frequency: 8, category: 'concept' },
        { word: 'POWER', frequency: 8, category: 'concept' },
        { word: 'VOICE', frequency: 8, category: 'concept' },
        { word: 'LIGHT', frequency: 8, category: 'concept' },
        { word: 'NIGHT', frequency: 8, category: 'concept' },
        { word: 'SMILE', frequency: 8, category: 'concept' },
        { word: 'SHINE', frequency: 8, category: 'concept' },
        { word: 'MUSIC', frequency: 9, category: 'concept' },
        { word: 'DANCE', frequency: 9, category: 'concept' },
        { word: 'STAGE', frequency: 9, category: 'concept' },
        { word: 'DREAM', frequency: 8, category: 'concept' },
        { word: 'YOUTH', frequency: 8, category: 'concept' },
        { word: 'MAGIC', frequency: 7, category: 'concept' },
        { word: 'BLOOM', frequency: 7, category: 'concept' },
        { word: 'BRAVE', frequency: 7, category: 'concept' },
        { word: 'ANGEL', frequency: 7, category: 'concept' },
        { word: 'STARS', frequency: 8, category: 'concept' },
        { word: 'GRACE', frequency: 7, category: 'concept' },
        { word: 'GLORY', frequency: 7, category: 'concept' },
        { word: 'PRIDE', frequency: 7, category: 'concept' },
        { word: 'CROWN', frequency: 7, category: 'concept' },
        { word: 'ROYAL', frequency: 7, category: 'concept' },

        // More words to reach ~60
        { word: 'SOUND', frequency: 8, category: 'concept' },
        { word: 'BEATS', frequency: 7, category: 'concept' },
        { word: 'SONGS', frequency: 8, category: 'concept' },
        { word: 'TUNES', frequency: 7, category: 'concept' },
        { word: 'SHOWS', frequency: 7, category: 'concept' },
        { word: 'TOURS', frequency: 7, category: 'concept' },
        { word: 'LOVED', frequency: 8, category: 'concept' },
        { word: 'HOPES', frequency: 7, category: 'concept' },
        { word: 'FAITH', frequency: 7, category: 'concept' },
        { word: 'STAND', frequency: 7, category: 'concept' }
    ];
}

/**
 * Get word list statistics
 */
function getWordListStats() {
    const categories = {};
    wordList.forEach(w => {
        categories[w.category] = (categories[w.category] || 0) + 1;
    });

    return {
        total: wordList.length,
        categories: categories,
        uniqueLetterWords: wordList.filter(w => hasUniqueLetters(w.word)).length
    };
}

/**
 * Refresh word list from Supabase
 */
async function refreshWordList() {
    try {
        const words = await refreshWordCache();
        if (words && words.length > 0) {
            wordList = words;
            initializeSolver(wordList);
            console.log(`Word list refreshed: ${wordList.length} words`);
        }
        return wordList;
    } catch (error) {
        logError('refreshWordList', error);
        return wordList;
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeWordList,
        getAllWords,
        getWordsByCategory,
        getCategories,
        searchWords,
        wordExists,
        getWordDetails,
        getRandomWord,
        getFallbackWordList,
        getWordListStats,
        refreshWordList
    };
}
