# Blue & Grey Helper - Quick Setup Guide

## What Was Built

A complete web-based helper/solver for the BTS-themed Wordle game with:

✅ **Smart Solver Algorithm**
- Entropy-based suggestions using information theory
- Prioritizes words with 5 unique letters for first guesses
- Pattern matching with memoization for performance

✅ **Supabase Backend**
- Shared word list (150+ BTS words)
- Collaborative learning (anonymous discovery tracking)
- Offline support with caching

✅ **Responsive UI**
- BTS purple theme
- Mobile-friendly design
- Interactive feedback input (tap to cycle colors)
- Real-time suggestions

✅ **Complete Documentation**
- Comprehensive README
- Database schema and seed data
- Deployment instructions

## Next Steps to Get It Running

### 1. Set Up Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create a free account

2. Create a new project:
   - Click "New Project"
   - Choose a name (e.g., "blue-grey-helper")
   - Create a strong database password
   - Select a region close to you

3. Once created, go to **SQL Editor** and run these files in order:
   - Copy contents of `supabase/schema.sql` → Paste → Run
   - Copy contents of `supabase/seed.sql` → Paste → Run

4. Get your API credentials:
   - Go to **Project Settings** → **API**
   - Copy your **Project URL**
   - Copy your **anon/public key**

### 2. Configure the App (2 minutes)

1. Open `js/supabase.js` in your code editor

2. Find this section (around line 5-8):
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'YOUR_SUPABASE_URL',
       anonKey: 'YOUR_SUPABASE_ANON_KEY'
   };
   ```

3. Replace with your actual credentials:
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'https://your-project.supabase.co',
       anonKey: 'your-actual-anon-key-here'
   };
   ```

### 3. Test Locally (2 minutes)

#### Option A: Using Python
```bash
cd "A:\.claude\BlueGreyHelper"
python -m http.server 8000
```

#### Option B: Using Node.js
```bash
cd "A:\.claude\BlueGreyHelper"
npx http-server
```

#### Option C: Just open in browser
- Simply open `index.html` directly (some features may not work)

Then visit `http://localhost:8000` and test:
- Enter a 5-letter guess
- Click feedback tiles to cycle colors (Dark → Grey → Blue)
- Click "Update Suggestions"
- Check that suggestions appear!

### 4. Deploy to Vercel (10 minutes)

#### Step 1: Push to GitHub

```bash
cd "A:\.claude\BlueGreyHelper"
git init
git add .
git commit -m "Initial commit: Blue & Grey Helper"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/blue-grey-helper.git
git branch -M main
git push -u origin main
```

#### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your `blue-grey-helper` repository
5. Configure:
   - **Framework Preset**: Other
   - **Build Command**: (leave empty)
   - **Output Directory**: `.` (just a period)
6. Click "Deploy"

#### Step 3: Add Environment Variables (Important!)

1. In Vercel project dashboard, go to **Settings** → **Environment Variables**

2. Add these variables:
   ```
   Name: SUPABASE_URL
   Value: https://your-project.supabase.co

   Name: SUPABASE_ANON_KEY
   Value: your-anon-key-here
   ```

3. Redeploy the project for changes to take effect

#### Step 4: Visit Your Live Site!

Your app will be live at: `https://your-project.vercel.app`

## Troubleshooting

### "No words loaded"
- Check that you ran both `schema.sql` and `seed.sql` in Supabase
- Verify your Supabase credentials are correct

### "Supabase not connected"
- App will work in offline mode with fallback word list (60 words)
- Check browser console for error messages
- Verify API credentials

### Suggestions not updating
- Open browser console (F12) and check for errors
- Try refreshing the page
- Check that word list loaded (console should show "Word list initialized")

### Deployment issues
- Make sure environment variables are set in Vercel
- Check that all files were committed to GitHub
- Redeploy after adding environment variables

## Optional Enhancements

Want to make it even better?

### Add More Words
1. Edit `supabase/seed.sql`
2. Add new words (must be exactly 5 letters!)
3. Run the new INSERT statements in Supabase SQL Editor

### Customize Colors
1. Edit `css/style.css`
2. Modify the `:root` variables at the top
3. Change `--bts-purple`, `--blue-correct`, etc.

### Add Analytics
1. Sign up for Google Analytics
2. Add tracking code to `index.html`

## Files Overview

```
📁 BlueGreyHelper/
├── 📄 index.html              Main app
├── 📁 css/                    Styling
│   ├── style.css             BTS purple theme
│   ├── grid.css              Game grid
│   └── keyboard.css          Virtual keyboard
├── 📁 js/                     JavaScript logic
│   ├── app.js                Initialization
│   ├── solver.js             🧠 Entropy algorithm
│   ├── gameState.js          State management
│   ├── wordList.js           Word database
│   ├── ui.js                 UI interactions
│   ├── storage.js            localStorage
│   ├── supabase.js           Backend
│   └── utils.js              Helpers
├── 📁 supabase/               Database
│   ├── schema.sql            Table structure
│   └── seed.sql              150+ BTS words
└── 📄 README.md               Full documentation
```

## Support

Questions? Issues?
- Check the main `README.md`
- Open browser console (F12) to see errors
- Verify Supabase setup is complete

---

Made with 💜 for ARMY

Enjoy solving Blue & Grey! 🎵
