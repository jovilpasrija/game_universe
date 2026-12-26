# Game Kainaat

Game Kainaat is a touch-friendly browser game portal for laptops, tablets,
and phones. It includes a matching-card game and three additional games.

## Included games

- **Matching Cards** — Match letters with animal cards.
- **Tic Tac Toe** — Play against the computer or a second player.
- **Sketch Pad** — Draw with crayon, marker, pencil, and eraser tools.
- **K Eat** — Jump, collect fruit and vegetables, avoid fast food, and dodge
  soda-can hurdles.

The portal also offers selectable seasons and background colors.

## Requirements

- Python 3
- A modern browser such as Safari, Chrome, Edge, or Firefox

No third-party Python packages or Node.js packages are required.

## Publish with GitHub Pages

The site is static and is published directly from the `public/` directory.
The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` deploys it
when changes are pushed to `main` (or when run manually).

In the repository settings, open **Pages** and set the build and deployment
source to **GitHub Actions**. After the workflow completes, GitHub Pages will
show the published site URL in that settings page and in the workflow run.

## Start the server

From the project directory, run:

```sh
python3 server.py --port 3000
```

The terminal displays:

- The laptop URL: `http://localhost:3000`
- The LAN URL for another device: `http://<laptop-IP>:3000`

For an iPad or phone, connect it to the same Wi-Fi network as the laptop and
open the LAN URL in its browser.

## Stop the server

Press `Ctrl+C` in the terminal where the server is running.

Or stop it from another terminal:

```sh
python3 server.py --stop --port 3000
```

## Project structure

```text
game_universe/
├── server.py
├── public/
│   ├── index.html
│   ├── game.html
│   ├── tic-tac-toe.html
│   ├── sketch.html
│   ├── k-eat.html
│   └── supporting CSS and JavaScript files
└── README.md
```

## Game controls

### Matching Cards

Select a name and season, then choose **Play Game**. Turn over cards to match
the same letter and animal pair.

### Tic Tac Toe

Choose 1 Player vs Computer or 2 Players. Enter both player names for a
two-player game.

### Sketch Pad

Choose Crayon, Marker, Pencil, or Eraser. Select a color and brush size, then
draw on the canvas.

### K Eat

Choose Easy, Medium, or Hard difficulty, and turn on Fast mode for 1.5× game
speed. Press `Space`, `↑`, or tap the game area to jump. Fruit and vegetables
add points; fast food subtracts points.
