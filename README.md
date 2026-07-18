# Study Log — Weekly Habit Register

A simple habit tracker for a 3rd year B.Tech student's daily routine (aptitude, college work, and skill development), styled like a class attendance register.

## Folder structure
```
study-log-tracker/
├── index.html      → main page
├── css/
│   └── style.css   → all styling
├── js/
│   └── script.js   → habit data, grid logic, streak/progress calculations
└── README.md
```

## Running it locally
No build step needed. Just open `index.html` in any browser (double-click it, or right-click → Open with → your browser).

## Deploying it for free
Any static host works since this is plain HTML/CSS/JS:

- **GitHub Pages**: push this folder to a GitHub repo → Settings → Pages → deploy from `main` branch → get a live `https://yourusername.github.io/repo-name/` URL.
- **Netlify Drop**: go to app.netlify.com/drop and drag this whole folder in → instant live URL.
- **Vercel**: import the GitHub repo at vercel.com/new → auto-deploys on every push.

## Editing the habits
Open `js/script.js` and edit the `HABITS` array at the top — each entry is `{ name, time }`. The grid rebuilds automatically from this list, so you can add, remove, or rename habit rows without touching the HTML.

## Data storage
Progress is saved in the browser's `localStorage`, keyed under `studyLogState`, so it persists across reloads on the same browser/device. It does not sync across devices. Use "Reset week" in the app to clear it.
