// Blue & Grey Helper - Game State Management

// Current game state
let currentGame = null;

/**
 * Initialize a new game
 */
function initNewGame() {
    currentGame = {
        id: generateUUID(),
        startTime: Date.now(),
        guesses: [],
        constraints: {
            mustContain: [],          // Letters confirmed in word
            mustNotContain: [],        // Letters not in word
            positionKnown: [],         // [{index: 0, letter: 'S'}]
            positionExcluded: []       // [{index: 1, letter: 'E'}]
        },
        solved: false,
        attempts: 0,
        answer: null  // We don't know the answer
    };

    // Save to storage
    GameStorage.saveGame(currentGame);

    console.log('New game initialized:', currentGame.id);
    return currentGame;
}

/**
 * Load existing game from storage
 */
function loadGame() {
    const saved = GameStorage.loadGame();
    if (saved) {
        currentGame = saved;
        console.log('Game loaded:', currentGame.id);
        return currentGame;
    }
    return null;
}

/**
 * Get current game state
 */
function getCurrentGame() {
    if (!currentGame) {
        currentGame = loadGame() || initNewGame();
    }
    return currentGame;
}

/**
 * Add a guess with feedback to the game
 */
function addGuess(word, feedback) {
    const game = getCurrentGame();

    const guess = {
        word: normalizeWord(word),
        feedback: feedback,  // Array of {letter, status}
        timestamp: Date.now()
    };

    game.guesses.push(guess);
    game.attempts++;

    // Update constraints based on feedback
    updateConstraints(guess);

    // Check if solved
    const allBlue = feedback.every(f => f.status === 'blue');
    if (allBlue) {
        game.solved = true;
        game.answer = guess.word;
        game.endTime = Date.now();

        // Report discovery to Supabase
        reportWordDiscovery(guess.word);
    }

    // Save updated game
    GameStorage.saveGame(game);

    console.log(`Guess added: ${guess.word}`, guess);
    return game;
}

/**
 * Update constraints based on feedback
 */
function updateConstraints(guess) {
    const game = getCurrentGame();
    const constraints = game.constraints;

    guess.feedback.forEach((fb, index) => {
        const letter = fb.letter;
        const status = fb.status;

        if (status === 'blue') {
            // Blue: Letter in correct position
            if (!constraints.positionKnown.find(p => p.index === index)) {
                constraints.positionKnown.push({ index, letter });
            }
            // Also add to mustContain if not already there
            if (!constraints.mustContain.includes(letter)) {
                constraints.mustContain.push(letter);
            }
        } else if (status === 'grey') {
            // Grey: Letter in word but wrong position
            if (!constraints.mustContain.includes(letter)) {
                constraints.mustContain.push(letter);
            }
            // Add to position excluded
            if (!constraints.positionExcluded.find(p => p.index === index && p.letter === letter)) {
                constraints.positionExcluded.push({ index, letter });
            }
        } else if (status === 'dark') {
            // Black/Dark: Letter not in word (unless it appears elsewhere with blue/grey)
            const letterElsewhere = guess.feedback.some((f, i) =>
                i !== index && f.letter === letter && f.status !== 'dark'
            );

            if (!letterElsewhere && !constraints.mustNotContain.includes(letter)) {
                constraints.mustNotContain.push(letter);
            }
        }
    });

    return constraints;
}

/**
 * Filter words based on current constraints
 */
function filterWordsByConstraints(words) {
    const game = getCurrentGame();
    const constraints = game.constraints;

    return words.filter(wordObj => {
        const word = wordObj.word;

        // Must contain all required letters
        for (const letter of constraints.mustContain) {
            if (!word.includes(letter)) {
                return false;
            }
        }

        // Must not contain excluded letters
        for (const letter of constraints.mustNotContain) {
            if (word.includes(letter)) {
                return false;
            }
        }

        // Check position constraints (blue tiles)
        for (const pos of constraints.positionKnown) {
            if (word[pos.index] !== pos.letter) {
                return false;
            }
        }

        // Check position exclusions (grey tiles)
        for (const pos of constraints.positionExcluded) {
            if (word[pos.index] === pos.letter) {
                return false;
            }
        }

        return true;
    });
}

/**
 * Get filtered word list (possible answers)
 */
function getPossibleWords(allWords) {
    const game = getCurrentGame();

    if (game.attempts === 0) {
        // First guess - return all words
        return allWords;
    }

    return filterWordsByConstraints(allWords);
}

/**
 * Reset/clear current game
 */
function resetGame() {
    currentGame = null;
    GameStorage.clearGame();
    console.log('Game reset');
}

/**
 * Get game statistics
 */
function getGameStats() {
    const game = getCurrentGame();

    return {
        attempts: game.attempts,
        solved: game.solved,
        answer: game.answer,
        duration: game.endTime ? game.endTime - game.startTime : Date.now() - game.startTime,
        guesses: game.guesses.length
    };
}

/**
 * Export game state for sharing
 */
function exportGameState() {
    const game = getCurrentGame();
    return {
        id: game.id,
        attempts: game.attempts,
        guesses: game.guesses.map(g => ({
            word: g.word,
            feedback: g.feedback
        })),
        solved: game.solved
    };
}

/**
 * Get constraint summary (for debugging/display)
 */
function getConstraintSummary() {
    const game = getCurrentGame();
    const c = game.constraints;

    return {
        mustContain: c.mustContain.join(', ') || 'None',
        mustNotContain: c.mustNotContain.join(', ') || 'None',
        positionKnown: c.positionKnown.map(p => `${p.letter} at ${p.index}`).join(', ') || 'None',
        positionExcluded: c.positionExcluded.map(p => `${p.letter} not at ${p.index}`).join(', ') || 'None'
    };
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNewGame,
        loadGame,
        getCurrentGame,
        addGuess,
        updateConstraints,
        filterWordsByConstraints,
        getPossibleWords,
        resetGame,
        getGameStats,
        exportGameState,
        getConstraintSummary
    };
}
