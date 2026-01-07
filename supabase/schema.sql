-- Blue & Grey BTS Helper - Supabase Database Schema

-- Table: bts_words
-- Stores all BTS-themed 5-letter words
CREATE TABLE IF NOT EXISTS bts_words (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word VARCHAR(5) UNIQUE NOT NULL CHECK (LENGTH(word) = 5),
  frequency INT DEFAULT 5 CHECK (frequency >= 1 AND frequency <= 10),
  category VARCHAR(50) NOT NULL,
  discovered_count INT DEFAULT 0,
  last_seen TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: word_discoveries
-- Tracks when words are discovered (anonymous)
CREATE TABLE IF NOT EXISTS word_discoveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word VARCHAR(5) NOT NULL,
  discovered_at TIMESTAMP DEFAULT NOW(),
  session_id VARCHAR(36) NOT NULL
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_bts_words_word ON bts_words(word);
CREATE INDEX IF NOT EXISTS idx_bts_words_category ON bts_words(category);
CREATE INDEX IF NOT EXISTS idx_bts_words_frequency ON bts_words(frequency DESC);
CREATE INDEX IF NOT EXISTS idx_word_discoveries_word ON word_discoveries(word);
CREATE INDEX IF NOT EXISTS idx_word_discoveries_date ON word_discoveries(discovered_at DESC);

-- Row Level Security (RLS) Policies
ALTER TABLE bts_words ENABLE ROW LEVEL SECURITY;
ALTER TABLE word_discoveries ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read words
CREATE POLICY "Public read access to bts_words"
  ON bts_words
  FOR SELECT
  USING (true);

-- Policy: Anyone can insert word discoveries (anonymous tracking)
CREATE POLICY "Public insert access to word_discoveries"
  ON word_discoveries
  FOR INSERT
  WITH CHECK (true);

-- Policy: Anyone can read word discoveries (for global stats)
CREATE POLICY "Public read access to word_discoveries"
  ON word_discoveries
  FOR SELECT
  USING (true);

-- Function to increment discovered_count
CREATE OR REPLACE FUNCTION increment_discovered_count(word_text VARCHAR(5))
RETURNS VOID AS $$
BEGIN
  UPDATE bts_words
  SET discovered_count = discovered_count + 1,
      last_seen = NOW(),
      updated_at = NOW()
  WHERE word = word_text;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_bts_words_updated_at
  BEFORE UPDATE ON bts_words
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
