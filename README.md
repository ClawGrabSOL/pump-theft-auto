# Pump Theft Auto

GTA-style loading screen / landing page with sign-up, sign-in, and wallet connect.

White background, cinematic art, film grain, scanlines, mouse parallax, and a chunky bottom HUD progress bar with rotating tips and named load stages.

## Run locally

```bash
python -m http.server 8765
# then open http://localhost:8765/
```

That's it — pure static `index.html` + `styles.css` + `app.js`.

## Stack

- Static HTML/CSS/JS, no framework
- Fonts: Bebas Neue, Inter, JetBrains Mono, Press Start 2P (Google Fonts)
- Mock wallet connect (Phantom / MetaMask / Solflare / WalletConnect)

## Easter egg

Press **[SPACE]** to skip the cutscene.
