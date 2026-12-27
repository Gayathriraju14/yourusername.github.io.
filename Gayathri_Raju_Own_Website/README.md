# Gayathri Raju — Own website (self-hosted)

This is your complete, independently runnable portfolio. No ChatGPT account, hosting service, GitHub account, subscription, or external dependencies are required to run it locally. The public frontend includes the existing animated career journey, projects, skills, roadmap, data and ML demos, and technology-stack section.

## 1. Start on your Mac

1. Download the ZIP and double-click it in Finder.
2. Open Terminal. If the extracted folder is in Downloads, run:

```bash
cd ~/Downloads/Gayathri_Raju_Own_Website
python3 server.py
```

Alternatively type `cd ` (with the space) in Terminal, drag the extracted folder from Finder onto Terminal, and press Enter. Then run `python3 server.py`. This avoids the "can't open file server.py" error from starting in the wrong directory. Python 3.10+ is required. No pip packages are needed.

- **Your personal local website:** http://gayathriraju.localhost:8000/
- **Fallback:** http://127.0.0.1:8000/
- **Private editing dashboard:** http://127.0.0.1:8000/admin/

If your browser cannot resolve the branded localhost address, use the fallback. A localhost URL is local to the device that opens it; it is NOT a public address. You can use port 8080 instead if 8000 is busy: `python3 server.py --port 8080`. Press Ctrl+C to stop the server.

## 2. Edit whenever you like

The dashboard lets you edit profile, education, five career-story chapters, project case studies, skills, recruiter-focused summaries and roadmap. Click **Save changes** to persist to the SQLite database. Refresh the website or click **Preview saved site**. The public page is generated from the saved data; the database is automatically initialized on first run.

To customize the layout, colors, technology-stack cards, or illustration, edit the files in `frontend/` with VS Code. For project links, use the dashboard. The technology-stack section itself is HTML and CSS, not editable via the dashboard.

Keep a backup using **Download JSON backup**, or run:

```bash
python3 server.py backup --output portfolio-backup.json
```

To restore a previously saved JSON backup, stop the server first and run:

```bash
python3 server.py restore --input portfolio-backup.json
```

## 3. Deploy to your own public server

The ZIP includes **public-site/**, a ready-to-deploy static snapshot of your portfolio. It contains HTML, CSS, JS, content and the illustration. It does not contain your admin dashboard, API, SQLite database, or Python server.

When you make future changes, click **Download website ZIP** in the private editor or export a fresh folder (choose a new/empty output directory):

```bash
python3 server.py export --output public-build
```

Upload ONLY the contents of `public-build/` (or the extracted website ZIP) into the web root on your own internet-accessible server. Replace the previous public frontend files with the updated export. Never upload your private editor, seed database, backups, or server.py into the public web root.

The included `deploy/Caddyfile.example` is an optional configuration template for a production static web server. Set the hostname to a domain you control and the root to your deployed public folder. See https://caddyserver.com/docs/quick-starts/static-files and https://caddyserver.com/docs/automatic-https.

For a public name like gayathriraju.com, you need a domain registered to you, DNS records pointing to your public server, and HTTPS. An unregistered name cannot be made globally reachable by writing HTML or running Python. You may self-host on your own server without buying web hosting, but a public domain under an existing TLD must be registered or delegated to you. A public IP may also be used if reachable, but it is not a personal domain.

Do not expose the local Python server, admin dashboard, or your Mac directly to the internet. Use a production web server for the static files and a firewall. A public website must remain available when recruiters visit; a laptop that is turned off will not serve it.

## 4. Files

- `server.py`: local HTTP server, content API, validation, SQLite persistence and export.
- `seed.json`: starter content for a fresh database (not a live database after first run).
- `frontend/`: editable website source.
- `admin/`: local-only content editor.
- `public-site/`: a production-ready static snapshot of the starting portfolio.
- `deploy/Caddyfile.example`: optional production server template.
- `test_server.py`: isolated integration tests; run `python3 -m unittest -v`.
- `data/`: created on first start; private database, never publish it.

The existing hosted website is separate; none of these files automatically affects it.
