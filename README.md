# MTU Life

MTU Life is a 3D campus life game built with Three.js. You play a student walking around a university campus: attend classes and exams, earn and spend money, visit the chapel, and meet other students.

## Run locally

The game is a static site. Serve the project folder with any static HTTP server, then open the page in a browser.

With Python:

```bash
python -m http.server 8000
```

Then open http://127.0.0.1:8000/ in your browser.

Or with Node:

```bash
npx serve .
```

Open the URL it prints.

## Files

- `index.html` - page shell and HUD.
- `game.js` - game logic, rendering, and models.
- `libs/three.min.js` - bundled Three.js (r149).
- `deploy/` - clean build output used for publishing (see `Deploy Game.ps1`).

## License

Released under the MIT License. See [LICENSE](LICENSE).