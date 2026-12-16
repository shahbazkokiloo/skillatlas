# SkillAtlas – Your Learning, Visualized

SkillAtlas is a lightweight learning dashboard for tracking skills, study sessions, and progress. It runs in the browser without a backend; session data and preferences are stored locally in the browser.

Built with HTML5, CSS3, Tailwind CSS (CDN), vanilla JavaScript, `localStorage`, and the Canvas API. No JavaScript application framework is used.

![SkillAtlas dashboard preview](screenshots/dashboard.png)

## Features

- View skill progress and learning statistics.
- Record a learning session with its skill, duration, confidence, and notes.
- Review recent activity and a seven-day canvas chart.
- Switch between dark and light themes.
- Keep data in browser `localStorage`.
- Use the responsive dashboard on desktop, tablet, and mobile.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example:

```powershell
python -m http.server 5501
```

Then open `http://localhost:5501`.

No package installation, build step, or backend is required.

## Deployment

The project is configured for static deployment on Vercel. Use the **Other** framework preset, leave the build and install commands empty, and set the output directory to `./`. A push to the connected `main` branch triggers a deployment when GitHub is connected to the Vercel project.

## Data and privacy

Data is stored in this browser's local storage and is not synchronized to an account or server. Clearing browser storage removes saved sessions, skill progress, and theme preferences.

## Project files

- `index.html` — dashboard structure and session form.
- `style.css` — responsive visual styling.
- `script.js` — dashboard behavior, canvas chart, and local storage.
- `vercel.json` — static Vercel routing configuration.
- `screenshots/` — project preview images.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
