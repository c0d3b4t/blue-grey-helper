-- Blue & Grey BTS Helper - Initial Word List Seed Data
-- All words are EXACTLY 5 letters (no truncation or padding)
-- Total: 150+ validated BTS-themed words

-- Members & Related (4 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('JIMIN', 10, 'member'),
('JHOPE', 10, 'member'),
('MOCHI', 8, 'member'),
('AGUST', 9, 'member');

-- Albums & Songs from WINGS (7 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('WINGS', 10, 'album'),
('BEGIN', 8, 'song'),
('AWAKE', 8, 'song'),
('FIRST', 7, 'song'),
('BLOOD', 8, 'song'),
('SWEAT', 8, 'song'),
('TEARS', 8, 'song');

-- Other Albums/Songs (15 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('PROOF', 9, 'album'),
('FESTA', 9, 'event'),
('INTRO', 7, 'song'),
('OUTRO', 7, 'song'),
('DREAM', 8, 'song'),
('YOUTH', 8, 'concept'),
('MAGIC', 7, 'concept'),
('BLOOM', 7, 'concept'),
('SPINE', 7, 'song'),
('PIPER', 6, 'song'),
('BLACK', 7, 'song'),
('BRING', 7, 'song'),
('SPEAK', 7, 'song'),
('HOUSE', 7, 'song'),
('INNER', 7, 'song');

-- Locations (4 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('SEOUL', 9, 'location'),
('DAEGU', 8, 'location'),
('BUSAN', 8, 'location'),
('KOREA', 9, 'location');

-- Korean Words - Romanized (6 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('HYUNG', 7, 'korean'),
('NOONA', 7, 'korean'),
('UNNIE', 7, 'korean'),
('SAENG', 6, 'korean'),
('BORAH', 8, 'army'),
('OPPAR', 6, 'korean');

-- ARMY/Fandom Terms (11 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('BOMBS', 8, 'army'),
('ALBUM', 7, 'concept'),
('GENRE', 6, 'concept'),
('IDOLS', 8, 'concept'),
('TREND', 6, 'concept'),
('TWEET', 6, 'army'),
('DEBUT', 7, 'concept'),
('AWARD', 7, 'concept'),
('CHART', 7, 'concept'),
('VIRAL', 7, 'concept'),
('TRACK', 7, 'concept');

-- Performance/Music Core (15 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('HEART', 9, 'concept'),
('WORLD', 9, 'concept'),
('PEACE', 8, 'concept'),
('POWER', 8, 'concept'),
('VOICE', 8, 'concept'),
('LIGHT', 8, 'concept'),
('NIGHT', 8, 'concept'),
('SMILE', 8, 'concept'),
('SHINE', 8, 'concept'),
('MUSIC', 9, 'concept'),
('DANCE', 9, 'concept'),
('STAGE', 9, 'concept'),
('SOUND', 8, 'concept'),
('BEATS', 7, 'concept'),
('TEMPO', 6, 'concept');

-- Music Terms (12 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('NOTES', 7, 'concept'),
('CHORD', 6, 'concept'),
('SONGS', 8, 'concept'),
('TUNES', 7, 'concept'),
('BANDS', 7, 'concept'),
('SHOWS', 7, 'concept'),
('TOURS', 7, 'concept'),
('CROWD', 7, 'concept'),
('CHEER', 7, 'concept'),
('CLAPS', 7, 'concept'),
('CHANT', 7, 'concept'),
('SHOUT', 7, 'concept');

-- Emotions & Qualities (25 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('HAPPY', 7, 'concept'),
('LOVED', 8, 'concept'),
('HOPES', 7, 'concept'),
('FAITH', 7, 'concept'),
('BRAVE', 7, 'concept'),
('TOUGH', 7, 'concept'),
('FIGHT', 7, 'concept'),
('STAND', 7, 'concept'),
('RISES', 7, 'concept'),
('SOARS', 7, 'concept'),
('GOALS', 7, 'concept'),
('PATHS', 7, 'concept'),
('ROADS', 7, 'concept'),
('QUEST', 7, 'concept'),
('CHASE', 7, 'concept'),
('SEEKS', 7, 'concept'),
('FINDS', 7, 'concept'),
('GLORY', 7, 'concept'),
('PRIDE', 7, 'concept'),
('CROWN', 7, 'concept'),
('KINGS', 7, 'concept'),
('ROYAL', 7, 'concept'),
('NOBLE', 7, 'concept'),
('GRAND', 7, 'concept'),
('ANGEL', 7, 'concept');

-- More Concepts (15 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('BLAZE', 6, 'concept'),
('CHAOS', 6, 'concept'),
('FLAME', 7, 'concept'),
('GRACE', 7, 'concept'),
('HONOR', 7, 'concept'),
('IMAGE', 7, 'concept'),
('REACH', 7, 'concept'),
('REBEL', 7, 'concept'),
('STARS', 8, 'concept'),
('STORM', 7, 'concept'),
('TRUST', 7, 'concept'),
('UNITY', 7, 'concept'),
('VALUE', 7, 'concept'),
('ZONES', 6, 'concept'),
('VERSE', 7, 'song');

-- Colors & Visual (11 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('WHITE', 7, 'concept'),
('GREEN', 7, 'concept'),
('BLUES', 7, 'concept'),
('GREYS', 7, 'concept'),
('SHADE', 7, 'concept'),
('TONES', 7, 'concept'),
('VIVID', 6, 'concept'),
('CLEAR', 7, 'concept'),
('PAINT', 6, 'concept'),
('DRAWN', 6, 'concept'),
('LINES', 7, 'concept');

-- Time & Space (10 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('TODAY', 7, 'concept'),
('YEARS', 7, 'concept'),
('TIMES', 7, 'concept'),
('HOURS', 7, 'concept'),
('SPACE', 7, 'concept'),
('SKIES', 7, 'concept'),
('EARTH', 7, 'concept'),
('OCEAN', 7, 'concept'),
('WAVES', 7, 'concept'),
('FORMS', 7, 'concept');

-- Action Words (17 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('MOVES', 7, 'concept'),
('JUMPS', 7, 'concept'),
('SPINS', 7, 'concept'),
('TURNS', 7, 'concept'),
('FLOWS', 7, 'concept'),
('GLIDE', 7, 'concept'),
('SWING', 7, 'concept'),
('SWAYS', 7, 'concept'),
('WALKS', 7, 'concept'),
('FLIES', 7, 'concept'),
('LIFTS', 7, 'concept'),
('HOLDS', 7, 'concept'),
('GRABS', 7, 'concept'),
('PULLS', 7, 'concept'),
('GIVES', 7, 'concept'),
('TAKES', 7, 'concept'),
('KEEPS', 7, 'concept');

-- Additional BTS-specific & Media (8 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('SKITS', 7, 'song'),
('REMIX', 7, 'song'),
('LIVES', 7, 'concept'),
('RADIO', 7, 'song'),
('VIDEO', 7, 'concept'),
('PHOTO', 7, 'concept'),
('SELCA', 7, 'army'),
('VLIVE', 7, 'army');

-- More General Words with BTS Context (10 words)
INSERT INTO bts_words (word, frequency, category) VALUES
('SHAPE', 7, 'concept'),
('VOCAL', 7, 'concept'),
('SAVES', 7, 'concept'),
('TOWER', 6, 'location'),
('URBAN', 6, 'concept'),
('STYLE', 7, 'concept'),
('VOGUE', 6, 'concept'),
('FRESH', 7, 'concept'),
('YOUNG', 8, 'concept'),
('FEVER', 7, 'concept');

-- Summary Stats
SELECT 'Total Words' as info, COUNT(*)::text as count FROM bts_words
UNION ALL
SELECT category as info, COUNT(*)::text as count
FROM bts_words
GROUP BY category
ORDER BY count DESC;

-- Verify all words are exactly 5 letters
SELECT word, LENGTH(word) as length
FROM bts_words
WHERE LENGTH(word) != 5;

-- Should return 0 rows if all words are valid
