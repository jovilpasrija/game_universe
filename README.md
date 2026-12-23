# Letter Animal Match

A touch-friendly matching card game made for a laptop and iPad browser.

## Start the server

From this folder, run:

```sh
python3 server.py --port 3000
```

The terminal prints both the laptop URL and the iPad URL. Make sure the laptop
and iPad are on the same Wi-Fi network.

Then open the iPad URL in Safari. If the iPad cannot connect, allow incoming
connections for Python in the laptop's firewall settings.

## Stop the server

Press `Ctrl+C` in the terminal where the server is running, or run this command
from another terminal:

```sh
python3 server.py --stop --port 3000
```
