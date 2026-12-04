# شمارنده دعا

## Live Demo

🌐 **[Open the live website](https://hadiswebpro.github.io/pray/)**


A simple, responsive Persian prayer counter built with **HTML, CSS, and vanilla JavaScript**.

## Features

- Increment and decrement the counter.
- Set a personal goal and track progress.
- Edit the prayer text.
- Automatically save the counter, goal, and edited prayer text in the browser using `localStorage`.
- Restore saved progress after refreshing or reopening the page.
- Keyboard shortcuts: `Enter` or `+` to increment, `-` to decrement.
- Persian right-to-left layout and responsive mobile design.
- Web app manifest for supported browsers' install experience.

## Getting started

No build tools or dependencies are required.

1. Clone or download this repository.
2. Open `index.html` in a browser.

For the best experience with the web app manifest and installation support, open the [live website](https://hadiswebpro.github.io/pray/) over HTTPS, or serve the project through a local development server (rather than opening the file directly).

To install the app on a supported browser, open the live website and use the browser menu's **Install app** or **Add to Home Screen** option.

## Project structure

```text
pray/
├── favicon/
├── index.html
├── style.css
├── script.js
├── manifest.json
└── README.md
```

## Local data

The app stores its state in the browser's `localStorage` under the key `pray-app-state-v1`. The saved data includes:

- Current counter value
- Personal goal
- Edited prayer text

This data stays in the current browser and device. It is not synced between devices or browsers. Clearing the browser's site data will remove it.

## License

No license has been specified for this project yet.
