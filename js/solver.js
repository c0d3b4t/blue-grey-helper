// Blue & Grey Helper - Solver Algorithm with Entropy Calculation

// Pattern cache for memoization
const patternCache = new Map();

// Pre-computed optimal starting words (will be calculated on init)
let optimalStarters = [];

/**
 * Generate feedback pattern for a guess-answer pair
 * Returns string like "20012" where:
 * 0 = black/dark (letter not in word)
 * 1 = grey (letter in word, wrong position)
 * 2 = blue (letter in correct position)
 */
function getPattern(guess, answer) {
    // Check cache first
    const cacheKey = `${guess}-${answer}`;
    if (patternCache.has(cacheKey)) {
        return patternCache.get(cacheKey);
    }

    const pattern = [0, 0, 0, 0, 0];
    const guessLetters = guess.split('');
    const answerLetters = answer.split('');
    const answerUsed = [false, false, false, false, false];

    // First pass: Mark blues (exact matches)
    for (let i = 0; i < 5; i++) {
        if (guessLetters[i] === answerLetters[i]) {
            pattern[i] = 2; // Blue
            answerUsed[i] = true;
            guessLetters[i] = null; // Mark as processed
        }
    }

    // Second pass: Mark greys (wrong position)
    for (let i = 0; i < 5; i++) {
        if (guessLetters[i] !== null) {
            const letter = guessLetters[i];
            const answerIndex = answerLetters.findIndex((l, idx) =>
                l === letter && !answerUsed[idx]
            );

            if (answerIndex !== -1) {
                pattern[i] = 1; // Grey
                answerUsed[answerIndex] = true;
            }
            // else pattern[i] stays 0 (dark)
        }
    }

    const patternStr = pattern.join('');
    patternCache.set(cacheKey, patternStr);
    return patternStr;
}

/**
 * Calculate entropy (expected information) for a word
 * Higher entropy = better guess
 */
function calculateEntropy(word, possibleAnswers) {
    if (possibleAnswers.length === 0) return 0;
    if (possibleAnswers.length === 1) return 0;

    const patternCounts = {};

    // Count occurrences of each pattern
    possibleAnswers.forEach(answer => {
        const pattern = getPattern(word, answer);
        patternCounts[pattern] = (patternCounts[pattern] || 0) + 1;
    });

    // Calculate entropy: -Σ(p * log2(p))
    let entropy = 0;
    const total = possibleAnswers.length;

    for (const count of Object.values(patternCounts)) {
        const probability = count / total;
        entropy -= probability * Math.log2(probability);
    }

    return entropy;
}

/**
 * Calculate score for a word combining entropy and frequency
 */
function calculateWordScore(word, possibleAnswers, wordFrequency = 5) {
    const entropy = calculateEntropy(word, possibleAnswers);
    const hasUnique = hasUniqueLetters(word) ? 1.1 : 1.0; // 10% bonus for unique letters
    const freqScore = wordFrequency / 10; // Normalize frequency (0-1)

    // Combined score: entropy (70%) + frequency (20%) + unique letter bonus
    return (entropy * 0.7) + (freqScore * 0.2) * hasUnique;
}

/**
 * Get top N word suggestions
 */
function getSuggestions(possibleWords, constraints, topN = 5) {
    if (!possibleWords || possibleWords.length === 0) {
        return [];
    }

    // If only 1-2 words left, just return them
    if (possibleWords.length <= 2) {
        return possibleWords.map(w => ({
            word: w.word,
            score: 10,
            category: w.category,
            frequency: w.frequency
        }));
    }

    // Sample for performance if list is large
    const sampleSize = Math.min(possibleWords.length, 200);
    const wordsToCheck = possibleWords.slice(0, sampleSize);

    // Convert to just word strings for pattern matching
    const answerStrings = possibleWords.map(w => w.word);

    // Score each word
    const scored = wordsToCheck.map(wordObj => {
        const score = calculateWordScore(wordObj.word, answerStrings, wordObj.frequency);
        return {
            word: wordObj.word,
            score: score,
            category: wordObj.category,
            frequency: wordObj.frequency
        };
    });

    // Sort by score (highest first) and return top N
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topN);
}

/**
 * Pre-compute optimal starting words
 * These should have:
 * 1. All unique letters
 * 2. High entropy
 * 3. Common letters (A, E, I, O, U, R, S, T, L, N)
 */
function computeOptimalStarters(allWords, topN = 20) {
    console.log('Computing optimal starting words...');

    // Filter words with all unique letters
    const uniqueWords = allWords.filter(w => hasUniqueLetters(w.word));

    if (uniqueWords.length === 0) {
        console.warn('No words with unique letters found');
        return allWords.slice(0, topN);
    }

    // Convert to word strings
    const allWordStrings = allWords.map(w => w.word);

    // Calculate entropy for each unique word
    const scored = uniqueWords.map(wordObj => {
        const entropy = calculateEntropy(wordObj.word, allWordStrings);
        return {
            word: wordObj.word,
            score: entropy,
            category: wordObj.category,
            frequency: wordObj.frequency,
            hasUniqueLetters: true
        };
    });

    // Sort by entropy (highest first)
    scored.sort((a, b) => b.score - a.score);

    const starters = scored.slice(0, topN);
    console.log('Top starting words:', starters.slice(0, 5).map(s => s.word).join(', '));

    return starters;
}

/**
 * Get optimal first guess
 */
function getOptimalFirstGuess() {
    if (optimalStarters.length === 0) {
        // Fallback starters if pre-computation hasn't run
        return {
            word: 'HEART',
            score: 10,
            category: 'concept',
            frequency: 9,
            hasUniqueLetters: true
        };
    }

    return optimalStarters[0];
}

/**
 * Get multiple starting options
 */
function getStartingOptions(count = 5) {
    if (optimalStarters.length === 0) {
        return [{
            word: 'HEART',
            score: 10,
            category: 'concept',
            frequency: 9,
            hasUniqueLetters: true
        }];
    }

    return optimalStarters.slice(0, count);
}

/**
 * Initialize solver with word list
 */
function initializeSolver(wordList) {
    if (!wordList || wordList.length === 0) {
        console.error('Cannot initialize solver: empty word list');
        return false;
    }

    // Clear pattern cache
    patternCache.clear();

    // Compute optimal starters
    optimalStarters = computeOptimalStarters(wordList, 20);

    console.log(`Solver initialized with ${wordList.length} words`);
    console.log(`Pattern cache cleared, optimal starters computed`);

    return true;
}

/**
 * Clear solver cache (for testing/debugging)
 */
function clearSolverCache() {
    patternCache.clear();
    console.log('Solver cache cleared');
}

/**
 * Get cache statistics
 */
function getCacheStats() {
    return {
        patternCacheSize: patternCache.size,
        optimalStartersCount: optimalStarters.length
    };
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getPattern,
        calculateEntropy,
        calculateWordScore,
        getSuggestions,
        computeOptimalStarters,
        getOptimalFirstGuess,
        getStartingOptions,
        initializeSolver,
        clearSolverCache,
        getCacheStats
    };
}
