# Ledger

A small, clean cash-book web app for tracking money in and money out. Built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

**[Live Demo](#)** · *(replace this link once GitHub Pages is live)*

## Features

- Add entries as either **income** or **expense**
- Running **balance**, plus separate income/expense totals, updated instantly
- Entries persist in the browser via `localStorage` — refresh the page and they're still there
- Remove any entry with one click
- Fully responsive, down to mobile widths
- Visible keyboard focus states and reduced-motion support

## Tech Stack

- HTML5
- CSS3 (custom properties, flexbox, no external UI libraries)
- Vanilla JavaScript (ES6 classes, no dependencies)

## Project Structure

```
.
├── index.html    # Markup
├── style.css     # Styling
├── script.js     # App logic (LedgerBook + LedgerUI classes)
└── README.md
```

## How It Works

The app is split into two small classes:

- **`LedgerBook`** — holds the list of entries and handles adding, removing, totaling, and persisting them to `localStorage`.
- **`LedgerUI`** — wires up the DOM: form submission, the income/expense toggle, rendering the entry list, and re-rendering totals whenever the book changes.

## Running Locally

No install or build step needed.

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Open `index.html` directly in your browser, or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## Deployment

This project is hosted with **GitHub Pages**:

1. Push the repo to GitHub.
2. Go to **Settings → Pages**.
3. Set the source to the `main` branch, root folder.
4. GitHub will publish it at `https://<your-username>.github.io/<your-repo-name>/`.

## License

Free to use for learning or as a portfolio piece.
