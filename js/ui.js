// Blue & Grey Helper - UI Management

// UI State
let currentGuessWord = '';
let currentFeedback = [];

/**
 * Initialize UI
 */
function initializeUI() {
    // Render game grid
    renderGameGrid();

    // Set up event listeners
    setupEventListeners();

    // Load existing game if any
    const game = getCurrentGame();
    if (game && game.guesses.length > 0) {
        renderExistingGuesses();
    }

    console.log('UI initialized');
}

/**
 * Render game grid (7 rows x 5 tiles)
 */
function renderGameGrid() {
    const gridContainer = document.getElementById('gameGrid');
    gridContainer.innerHTML = '';

    for (let row = 0; row < 7; row++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'grid-row';
        rowDiv.id = `grid-row-${row}`;

        for (let col = 0; col < 5; col++) {
            const tile = document.createElement('div');
            tile.className = 'grid-tile empty';
            tile.id = `tile-${row}-${col}`;
            rowDiv.appendChild(tile);
        }

        gridContainer.appendChild(rowDiv);
    }
}

/**
 * Render existing guesses from game state
 */
function renderExistingGuesses() {
    const game = getCurrentGame();

    game.guesses.forEach((guess, rowIndex) => {
        renderGuessInGrid(guess, rowIndex);
    });
}

/**
 * Render a guess in the grid
 */
function renderGuessInGrid(guess, rowIndex) {
    const word = guess.word;
    const feedback = guess.feedback;

    for (let col = 0; col < 5; col++) {
        const tile = document.getElementById(`tile-${rowIndex}-${col}`);
        tile.textContent = word[col];
        tile.classList.remove('empty');
        tile.classList.add('filled', feedback[col].status);
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // New game button
    document.getElementById('newGameBtn').addEventListener('click', handleNewGame);

    // Help button
    document.getElementById('helpBtn').addEventListener('click', showHelpModal);

    // Close help modal
    document.getElementById('closeHelpModal').addEventListener('click', hideHelpModal);

    // Click outside modal to close
    document.getElementById('helpModal').addEventListener('click', (e) => {
        if (e.target.id === 'helpModal') {
            hideHelpModal();
        }
    });

    // Guess input
    const guessInput = document.getElementById('guessInput');
    guessInput.addEventListener('input', handleGuessInput);
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmitGuess();
        }
    });

    // Submit guess button
    document.getElementById('submitGuessBtn').addEventListener('click', handleSubmitGuess);

    // Submit feedback button
    document.getElementById('submitFeedbackBtn').addEventListener('click', handleSubmitFeedback);
}

/**
 * Handle guess input
 */
function handleGuessInput(e) {
    let value = e.target.value.toUpperCase();

    // Only allow letters
    value = value.replace(/[^A-Z]/g, '');

    // Limit to 5 characters
    if (value.length > 5) {
        value = value.slice(0, 5);
    }

    e.target.value = value;
    currentGuessWord = value;
}

/**
 * Handle submit guess
 */
function handleSubmitGuess() {
    const word = normalizeWord(currentGuessWord);

    if (!isValidWord(word)) {
        showToast('Please enter exactly 5 letters');
        return;
    }

    // Show feedback input section
    showFeedbackInput(word);
}

/**
 * Show feedback input section
 */
function showFeedbackInput(word) {
    const feedbackSection = document.getElementById('feedbackSection');
    feedbackSection.style.display = 'block';

    // Create feedback tiles
    const tilesContainer = document.getElementById('feedbackTiles');
    tilesContainer.innerHTML = '';

    currentFeedback = [];

    for (let i = 0; i < 5; i++) {
        const letter = word[i];
        const tile = document.createElement('div');
        tile.className = 'feedback-tile dark'; // Start with dark
        tile.textContent = letter;
        tile.dataset.index = i;
        tile.dataset.status = 'dark';

        // Click to cycle through states
        tile.addEventListener('click', () => cycleFeedbackTile(tile));

        tilesContainer.appendChild(tile);

        currentFeedback.push({
            letter: letter,
            status: 'dark'
        });
    }

    // Scroll to feedback section
    feedbackSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Cycle feedback tile through states
 */
function cycleFeedbackTile(tile) {
    const index = parseInt(tile.dataset.index);
    const currentStatus = tile.dataset.status;

    // Cycle: dark (black) → grey → blue → dark
    let nextStatus;
    if (currentStatus === 'dark') {
        nextStatus = 'grey';
    } else if (currentStatus === 'grey') {
        nextStatus = 'blue';
    } else {
        nextStatus = 'dark';
    }

    // Update tile
    tile.classList.remove('dark', 'grey', 'blue');
    tile.classList.add(nextStatus);
    tile.dataset.status = nextStatus;

    // Update feedback array
    currentFeedback[index].status = nextStatus;

    // Add animation
    tile.classList.add('flip');
    setTimeout(() => tile.classList.remove('flip'), 600);
}

/**
 * Handle submit feedback
 */
async function handleSubmitFeedback() {
    const word = normalizeWord(currentGuessWord);

    // Add guess to game state
    addGuess(word, currentFeedback);

    // Render guess in grid
    const game = getCurrentGame();
    const rowIndex = game.guesses.length - 1;
    renderGuessInGrid(game.guesses[rowIndex], rowIndex);

    // Clear input
    document.getElementById('guessInput').value = '';
    currentGuessWord = '';

    // Hide feedback section
    document.getElementById('feedbackSection').style.display = 'none';

    // Update suggestions
    await updateSuggestions();

    // Update stats
    updateStats();

    // Check if solved
    if (game.solved) {
        showToast(`Congratulations! You found it in ${game.attempts} guesses! 🎉`, 5000);
    }
}

/**
 * Update suggestions based on current game state
 */
async function updateSuggestions() {
    const suggestionSection = document.getElementById('suggestionsSection');
    const primarySuggestion = document.getElementById('primarySuggestion');
    const otherSuggestions = document.getElementById('otherSuggestions');

    // Show loading
    primarySuggestion.innerHTML = '<div class="suggestion-loading">Calculating best suggestions...</div>';
    otherSuggestions.innerHTML = '';

    try {
        // Get possible words
        const allWords = getAllWords();
        const possible = getPossibleWords(allWords);

        // Update remaining words count
        document.getElementById('remainingWords').textContent = formatNumber(possible.length);

        if (possible.length === 0) {
            primarySuggestion.innerHTML = '<div class="suggestion-loading">No matching words found. Check your feedback!</div>';
            return;
        }

        // Get suggestions
        const game = getCurrentGame();
        const suggestions = game.attempts === 0
            ? getStartingOptions(5)
            : getSuggestions(possible, game.constraints, 5);

        if (suggestions.length === 0) {
            primarySuggestion.innerHTML = '<div class="suggestion-loading">No suggestions available</div>';
            return;
        }

        // Render primary suggestion
        const primary = suggestions[0];
        primarySuggestion.innerHTML = `
            <div class="suggestion-word">${primary.word}</div>
            <div class="suggestion-meta">
                <span class="suggestion-score">Score: ${primary.score.toFixed(1)}</span>
                <span class="suggestion-category">${primary.category}</span>
                ${hasUniqueLetters(primary.word) ? '<span>⭐ Unique letters</span>' : ''}
            </div>
        `;

        // Render other suggestions
        if (suggestions.length > 1) {
            otherSuggestions.innerHTML = '<h4 style="font-size: 0.9rem; margin-bottom: 10px; color: var(--text-secondary);">Other Options:</h4>';

            suggestions.slice(1).forEach(sug => {
                const item = document.createElement('div');
                item.className = 'suggestion-item';
                item.innerHTML = `
                    <span class="suggestion-item-word">${sug.word}</span>
                    <span class="suggestion-item-details">${sug.score.toFixed(1)} · ${sug.category}</span>
                `;
                // Click to use this suggestion
                item.addEventListener('click', () => {
                    document.getElementById('guessInput').value = sug.word;
                    currentGuessWord = sug.word;
                    showToast(`Suggestion selected: ${sug.word}`);
                });
                otherSuggestions.appendChild(item);
            });
        }

    } catch (error) {
        logError('updateSuggestions', error);
        primarySuggestion.innerHTML = '<div class="suggestion-loading">Error calculating suggestions</div>';
    }
}

/**
 * Update stats display
 */
async function updateStats() {
    try {
        // Update remaining words
        const allWords = getAllWords();
        const possible = getPossibleWords(allWords);
        document.getElementById('remainingWords').textContent = formatNumber(possible.length);

        // Update global stats
        const stats = await getGlobalStats();
        document.getElementById('totalDiscoveries').textContent = formatNumber(stats.totalDiscoveries);
    } catch (error) {
        logError('updateStats', error);
    }
}

/**
 * Handle new game
 */
async function handleNewGame() {
    if (confirm('Start a new game? Current progress will be lost.')) {
        resetGame();
        renderGameGrid();
        document.getElementById('guessInput').value = '';
        document.getElementById('feedbackSection').style.display = 'none';
        currentGuessWord = '';
        currentFeedback = [];

        await updateSuggestions();
        await updateStats();

        showToast('New game started! Good luck! 💜');
    }
}

/**
 * Show help modal
 */
function showHelpModal() {
    document.getElementById('helpModal').style.display = 'flex';
}

/**
 * Hide help modal
 */
function hideHelpModal() {
    document.getElementById('helpModal').style.display = 'none';
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeUI,
        updateSuggestions,
        updateStats
    };
}
