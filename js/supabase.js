// Blue & Grey Helper - Supabase Client Integration

// Supabase configuration (will be replaced with environment variables)
const SUPABASE_CONFIG = {
    url: 'https://qdpcdpfvuodtbrtowllj.supabase.co', // Replace with your Supabase project URL
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFkcGNkcGZ2dW9kdGJydG93bGxqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3NDkyODIsImV4cCI6MjA4MzMyNTI4Mn0.WE2XbyVLLhiitss4CW2v5t3kpLgbe9ltwgh-mB8L40A' // Replace with your Supabase anon key
};

// Initialize Supabase client
let supabaseClient = null;

/**
 * Initialize Supabase
 */
function initSupabase() {
    try {
        // Check if Supabase library is loaded
        if (typeof window.supabase === 'undefined') {
            console.warn('Supabase library not loaded. Running in offline mode.');
            return false;
        }

        // Check for environment variables (for Vercel deployment)
        const url = window.SUPABASE_URL || SUPABASE_CONFIG.url;
        const key = window.SUPABASE_ANON_KEY || SUPABASE_CONFIG.anonKey;

        if (!url || !key || url.includes('YOUR_SUPABASE')) {
            console.warn('Supabase credentials not configured. Running in offline mode.');
            return false;
        }

        // Create Supabase client using the global supabase object
        supabaseClient = window.supabase.createClient(url, key);
        console.log('Supabase client created successfully');
        return true;
    } catch (error) {
        logError('initSupabase', error);
        return false;
    }
}

/**
 * Check if Supabase is connected
 */
function isSupabaseConnected() {
    return supabaseClient !== null;
}

/**
 * Fetch word list from Supabase
 */
async function fetchWordList() {
    try {
        // Check if cache is valid first
        if (!WordCacheStorage.isCacheExpired()) {
            console.log('Using cached word list');
            return WordCacheStorage.loadCache();
        }

        // Try to fetch from Supabase
        if (!isSupabaseConnected()) {
            console.log('Supabase not connected, using cached words');
            return WordCacheStorage.loadCache() || [];
        }

        const { data, error } = await supabaseClient
            .from('bts_words')
            .select('word, frequency, category')
            .order('frequency', { ascending: false });

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            console.warn('No words returned from Supabase');
            return WordCacheStorage.loadCache() || [];
        }

        // Cache the results
        WordCacheStorage.saveCache(data);
        console.log(`Fetched ${data.length} words from Supabase`);

        return data;
    } catch (error) {
        logError('fetchWordList', error);
        // Fallback to cached words
        const cached = WordCacheStorage.loadCache();
        console.log(`Using cached words (${cached.length} words)`);
        return cached;
    }
}

/**
 * Report word discovery to Supabase
 */
async function reportWordDiscovery(word) {
    try {
        if (!isSupabaseConnected()) {
            console.log('Supabase not connected, skipping discovery report');
            return false;
        }

        const sessionId = getOrCreateSessionId();

        // Insert discovery record
        const { error: insertError } = await supabaseClient
            .from('word_discoveries')
            .insert({
                word: word.toUpperCase(),
                session_id: sessionId
            });

        if (insertError) {
            throw insertError;
        }

        // Increment discovery count using the database function
        const { error: incrementError } = await supabaseClient
            .rpc('increment_discovered_count', {
                word_text: word.toUpperCase()
            });

        if (incrementError) {
            // Non-critical error, log but don't fail
            console.warn('Failed to increment discovery count:', incrementError);
        }

        console.log(`Reported discovery of word: ${word}`);
        return true;
    } catch (error) {
        logError('reportWordDiscovery', error);
        return false;
    }
}

/**
 * Get global statistics
 */
async function getGlobalStats() {
    try {
        if (!isSupabaseConnected()) {
            return {
                totalDiscoveries: 0,
                recentWords: []
            };
        }

        // Get discoveries from last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const { data, error } = await supabaseClient
            .from('word_discoveries')
            .select('word, discovered_at')
            .gte('discovered_at', thirtyDaysAgo.toISOString())
            .order('discovered_at', { ascending: false });

        if (error) {
            throw error;
        }

        // Get unique words
        const uniqueWords = [...new Set(data.map(d => d.word))];

        return {
            totalDiscoveries: data.length,
            recentWords: uniqueWords.slice(0, 10)
        };
    } catch (error) {
        logError('getGlobalStats', error);
        return {
            totalDiscoveries: 0,
            recentWords: []
        };
    }
}

/**
 * Add a new word to the database (admin function)
 */
async function addWord(word, frequency = 5, category = 'concept') {
    try {
        if (!isSupabaseConnected()) {
            console.error('Supabase not connected');
            return false;
        }

        const normalizedWord = normalizeWord(word);
        if (!isValidWord(normalizedWord)) {
            console.error('Invalid word format');
            return false;
        }

        const { error } = await supabaseClient
            .from('bts_words')
            .insert({
                word: normalizedWord,
                frequency: frequency,
                category: category
            });

        if (error) {
            throw error;
        }

        console.log(`Added new word: ${normalizedWord}`);

        // Invalidate cache
        WordCacheStorage.clearCache();

        return true;
    } catch (error) {
        logError('addWord', error);
        return false;
    }
}

/**
 * Search words by pattern (for debugging/admin)
 */
async function searchWords(pattern) {
    try {
        if (!isSupabaseConnected()) {
            console.error('Supabase not connected');
            return [];
        }

        const { data, error } = await supabaseClient
            .from('bts_words')
            .select('*')
            .ilike('word', `%${pattern}%`)
            .limit(20);

        if (error) {
            throw error;
        }

        return data;
    } catch (error) {
        logError('searchWords', error);
        return [];
    }
}

/**
 * Refresh word cache manually
 */
async function refreshWordCache() {
    try {
        WordCacheStorage.clearCache();
        const words = await fetchWordList();
        showToast(`Refreshed word list: ${words.length} words loaded`);
        return words;
    } catch (error) {
        logError('refreshWordCache', error);
        showToast('Failed to refresh word list', 3000);
        return [];
    }
}

// Initialize Supabase on script load
initSupabase();

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initSupabase,
        isSupabaseConnected,
        fetchWordList,
        reportWordDiscovery,
        getGlobalStats,
        addWord,
        searchWords,
        refreshWordCache
    };
}
