# My Computer Book v0.2.0

A Windows desktop app built with Electron, Node.js, HTML, CSS and JavaScript.

## Features
- CPU, GPU, RAM, storage, Windows and architecture information
- Refresh system information
- Open Windows Sound and Display settings
- Pangolin-Regular font support
- Light and dark themes; the selected theme is remembered

## Add your font
Copy your existing `Pangolin-Regular.ttf` file into:
`assets/fonts/Pangolin-Regular.ttf`

Make sure the extension is `.ttf` (not `.tff`).

## Run on Windows
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open a terminal in the extracted `MyComputerBook` folder.
4. Run `npm install`.
5. Run `npm start`.

The first install needs an internet connection to download the dependencies.

## Notes
- Sound and Display buttons open the corresponding Windows Settings pages. They do not directly change system values.
- GPU detection depends on what Windows and the system-information library expose.
- This is a starter project, not an installer. It runs with `npm start`.
