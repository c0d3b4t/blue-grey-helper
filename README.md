# Blue & Grey Helper 🎵

A smart helper/solver for the BTS-themed Wordle game "Blue & Grey" at [b-cd.app/blueandgrey](https://b-cd.app/blueandgrey).

## Features

- 🧠 **Smart Algorithm**: Uses information theory (entropy maximization) to suggest optimal guesses
- 🎯 **Unique Letters First**: Initial guesses prioritize 5 different letters for maximum information
- 💜 **BTS-Themed**: 150+ words from BTS songs, albums, members, and ARMY culture
- 🌐 **Collaborative Learning**: Shared word list benefits all users
- 📱 **Mobile-Friendly**: Responsive design works on desktop and mobile
- 💾 **Offline Support**: Caches word list for offline use

## How to Use

1. **Enter your guess** from the game (5 letters)
2. **Mark the feedback** by tapping each tile:
   - ⬛ **Dark** - Letter not in word
   - 🟨 **Grey** - Letter in word, wrong position
   - 🟦 **Blue** - Letter in correct position
3. **Click "Update Suggestions"** to get the next best guesses
4. **Use the top suggestion** in your game and repeat!

## Setup Instructions

### Prerequisites

- A [Supabase](https://supabase.com) account (free tier works)
- [Git](https://git-scm.com/) installed
- A code editor (VS Code recommended)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd BlueGreyHelper
```

### Step 2: Set Up Supabase Database

1. Create a new project at [supabase.com](https://supabase.com)

2. Go to the SQL Editor and run the schema:
   ```bash
   # Copy contents of supabase/schema.sql and run in Supabase SQL Editor
   ```

3. Seed the database with initial words:
   ```bash
   # Copy contents of supabase/seed.sql and run in Supabase SQL Editor
   ```

4. Get your API credentials from **Project Settings** → **API**:
   - Project URL
   - Anon/Public Key

### Step 3: Configure Environment

1. Open `js/supabase.js`

2. Replace the placeholder values:
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'YOUR_SUPABASE_URL',
       anonKey: 'YOUR_SUPABASE_ANON_KEY'
   };
   ```

### Step 4: Test Locally

1. Open `index.html` in your browser (use a local server for best results):
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js http-server
   npx http-server
   ```

2. Visit `http://localhost:8000`

3. Test the functionality:
   - Enter a guess
   - Mark feedback
   - Check suggestions

## Deployment to Vercel

### Prerequisites

- [Vercel](https://vercel.com) account
- GitHub repository

### Steps

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure settings:
     - **Framework Preset**: Other
     - **Build Command**: (leave empty)
     - **Output Directory**: `.` (root)

3. **Add Environment Variables** (in Vercel project settings):
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Deploy**!

5. **Optional**: Add custom domain in Vercel settings

## Project Structure

```
BlueGreyHelper/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main styles + BTS purple theme
│   ├── grid.css           # Game grid styling
│   └── keyboard.css       # Virtual keyboard
├── js/
│   ├── app.js             # App initialization
│   ├── solver.js          # Entropy-based solver algorithm
│   ├── wordList.js        # Word list management
│   ├── gameState.js       # Game state tracking
│   ├── ui.js              # UI interactions
│   ├── storage.js         # localStorage management
│   ├── supabase.js        # Supabase client
│   └── utils.js           # Utility functions
├── supabase/
│   ├── schema.sql         # Database schema
│   └── seed.sql           # Initial word data
└── README.md              # This file
```

## How It Works

### The Algorithm

The helper uses **information theory** to calculate the best guesses:

1. **Pattern Matching**: For each possible guess-answer pair, generates a feedback pattern (243 possibilities: 3^5)

2. **Entropy Calculation**: Calculates expected information gain (entropy) for each candidate word
   ```
   Entropy = -Σ(p * log2(p))
   ```

3. **Word Scoring**: Combines multiple factors:
   ```
   Score = (entropy × 0.7) + (BTS frequency × 0.2) + unique letter bonus
   ```

4. **Optimal Suggestions**: Ranks words by score and suggests top options

### First Guess Strategy

- **Prioritizes words with 5 unique letters** (no repeating letters)
- **Tests common vowels and consonants** (A, E, I, O, U, R, S, T, L, N)
- **Examples**: HEART, SHINE, WORLD, MUSIC, STAGE

### Collaborative Learning

- All users share the same word list via Supabase
- Word discoveries are reported anonymously
- New words benefit everyone

## Word List

The helper includes 150+ BTS-themed 5-letter words:

### Categories:
- **Members**: JIMIN, JHOPE, MOCHI, AGUST
- **Albums**: WINGS, PROOF
- **Songs**: BEGIN, AWAKE, TEARS, BLOOD, SWEAT
- **Locations**: SEOUL, BUSAN, DAEGU, KOREA
- **Korean**: HYUNG, NOONA, UNNIE, BORAH, SAENG
- **ARMY**: BOMBS, TWEET, SELCA, VLIVE
- **Concepts**: HEART, WORLD, PEACE, MUSIC, DANCE, STAGE, DREAM, YOUTH

All words are **exactly 5 letters** - no truncation or padding!

## Contributing

Want to add more BTS words?

1. Fork the repository
2. Add words to `supabase/seed.sql` (must be exactly 5 letters!)
3. Submit a pull request

## Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Backend**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Algorithm**: Information Theory (Entropy Maximization)

## Credits

- Built with 💜 for ARMY
- Original game: [Blue & Grey](https://b-cd.app/blueandgrey)
- Inspired by 3Blue1Brown's Wordle analysis

## License

MIT License - Feel free to use and modify!

## Support

Having issues? [Open an issue](https://github.com/your-username/BlueGreyHelper/issues) on GitHub.

---

**Note**: This is a helper tool to assist with playing the game. Please play the actual game at [b-cd.app/blueandgrey](https://b-cd.app/blueandgrey)!

Made with 💜 by ARMY, for ARMY
