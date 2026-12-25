# mesh-qr-snake

[![pages](https://img.shields.io/badge/live-baditaflorin.github.io%2Fmesh-qr-snake-22a6b3)](https://baditaflorin.github.io/mesh-qr-snake/)
[![version](https://img.shields.io/badge/version-0.1.1-blue)](https://github.com/baditaflorin/mesh-qr-snake/blob/main/package.json)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

> Daisy-chain QR around a circle of phones — payload walks zero-network

Live: **https://baditaflorin.github.io/mesh-qr-snake/**

Source: **https://github.com/baditaflorin/mesh-qr-snake**

Tip the dev: **https://www.paypal.com/paypalme/florinbadita**

---

## What it is

One phone shows a QR code, the next one reads it and shows a new one. The code carries the room, the phone, its name and a counter: how many times it has been handed on. The first phone shows 0 and every phone that reads it adds one, so after a circle of six phones the first one gets 6.

The phones need internet once, to open the page. After that a small service worker (`public/sw.js`) keeps a copy of the app on the phone, so it also opens in flight mode; with internet the page always comes from the network.

Peer-to-peer browser app, no backend of its own beyond the self-hosted WebRTC stack listed below. Built on `@baditaflorin/mesh-common`, hosted on GitHub Pages from `docs/`.

## Quickstart (local)

```bash
git clone https://github.com/baditaflorin/mesh-common
git clone https://github.com/baditaflorin/mesh-qr-snake
cd mesh-qr-snake
npm install
npm run dev
```

`mesh-common` must sit as a **sibling** directory because `package.json` references it via `file:../mesh-common`.

## Self-hosted infrastructure

| Repo                                              | Endpoint                               | Purpose                     |
| ------------------------------------------------- | -------------------------------------- | --------------------------- |
| https://github.com/baditaflorin/signaling-server  | `wss://turn.0docker.com/ws`            | y-webrtc signaling fan-out  |
| https://github.com/baditaflorin/turn-token-server | `https://turn.0docker.com/credentials` | HMAC TURN creds, 1-hour TTL |
| https://github.com/baditaflorin/coturn-hetzner    | `turn:turn.0docker.com:3479`           | TURN relay                  |

## Settings overrides (localStorage keys)

The settings drawer lets the user override signaling and TURN endpoints. Keys:

- `mesh-qr-snake:signalingUrl`
- `mesh-qr-snake:turnTokenUrl`
- `mesh-qr-snake:iceServers`
- `mesh-qr-snake:room`

If endpoints are blank or unreachable, the app falls back to STUN-only.

## Build & deploy

GitHub Pages serves the committed `docs/` directory on the `main` branch. There is **no GitHub Actions build workflow**; the Husky pre-commit + pre-push hooks gate formatting / typecheck / smoke build locally.

```bash
npm run smoke   # build + sanity-check docs/
```

## Privacy

See `docs/privacy.md` for the threat model — what other peers in the mesh see, what the self-hosted infra sees, what stays local.

## License

MIT — see `LICENSE`.
