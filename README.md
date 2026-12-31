# BeatWave

A free, open-source (GPL-3.0), ad-free music player from [VortexApps](https://vortexapps.vercel.app) for Android, Windows PC and the web. BeatWave streams from YouTube Music without ads, requires no account, and keeps preferences and downloads on your device.

[![Latest release](https://img.shields.io/github/v/release/vortexapps67/BeatWave?style=flat-square&label=release&color=7c5cff)](https://github.com/vortexapps67/BeatWave/releases/latest)
[![GitHub stars](https://img.shields.io/github/stars/vortexapps67/BeatWave?style=flat-square&color=67e8f9)](https://github.com/vortexapps67/BeatWave/stargazers)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-blue?style=flat-square)](https://www.gnu.org/licenses/gpl-3.0.html)
[![Discord](https://img.shields.io/badge/Discord-join-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.gg/spbuDTePSR)

## Platforms

| Platform | Current version | Where |
| --- | --- | --- |
| Android | v6.1.1 (APK, 63.30 MB, 18 Oct 2026) | [GitHub Releases](https://github.com/vortexapps67/BeatWave/releases/latest) · [Download page](https://beatwave.de5.net/download.html) |
| Windows PC | v3.0.1 (setup exe, 221.16 MB, 31 Dec 2026) | [beatwave-pc releases](https://github.com/arshhpersonal18/beatwave-pc/releases/latest) · [beatwavepc.vercel.app](https://beatwavepc.vercel.app) |
| Web | Always current | [beatwave.de5.net/web.html](https://beatwave.de5.net/web.html) |

This repository holds the website, the web player and the Android app sources. BeatWave PC lives in [arshhpersonal18/beatwave-pc](https://github.com/arshhpersonal18/beatwave-pc).

## Features

**Streaming and playback**

- Ad-free streaming from YouTube Music, with no account
- Lossless 16-bit and 24-bit FLAC, MP3 and WAV local playback
- Download manager with Offline Mode for tracks, albums and playlists (Android)
- Gapless playback and crossfade
- Background playback, notification controls and Dynamic Island-style status on supported devices
- Switch between audio-only and video playback
- Data Saver mode (Beta)

**Discovery**

- Search, Charts, Podcasts, Moods and Genres
- Smart recommendations and AI Hub queue suggestions
- BeatWave Find: identify a song playing around you
- Import playlists from Spotify (Android)
- Listen Together sessions on Android and cast rooms with QR codes, room codes and chat in the web player

**Lyrics and personalisation**

- Word-by-word synced lyrics with several animations
- Lyrics+ provider and built-in AI translation
- Settings search, UI density scale, high refresh rate support
- Hide player thumbnail, crop album art, hide video songs and Shorts
- Pause on mute, resume on Bluetooth reconnect, set a song as ringtone
- Share songs through Odesli

**Not supported:** there is no iOS/iPadOS app and no macOS or Linux desktop app — use the web player in a browser there. Offline downloads and local file playback are Android-only; the PC and web players need an internet connection. BeatWave is not on Google Play or the App Store.

## Installation

### Android

1. Download `beatwave-v6.1.1-gms.apk` from [GitHub Releases](https://github.com/vortexapps67/BeatWave/releases/latest) or the [download page](https://beatwave.de5.net/download.html). The checksum is listed on the download page.
2. Allow your browser or file manager to install unknown apps when Android asks.
3. Open the APK, confirm the install and allow notifications for playback controls.
4. Requires Android 8.0 (API 26) or newer.

Updates install over the existing app. The GMS build includes Google Cast support; a FOSS build (without Google Play Services) can be compiled from source.

### Windows PC

Download the latest `beatwavepc-setup.exe` from [beatwave-pc releases](https://github.com/arshhpersonal18/beatwave-pc/releases/latest), verify its SHA-256 checksum (listed on the [download page](https://beatwave.de5.net/download.html)), run the installer and choose whether to install for all users or only you. BeatWave PC requires 300MB+ of free space and the ability to run `beatwavepc-setup.exe`. SmartScreen may ask for confirmation because the build is not code-signed.

### Web player

Open [beatwave.de5.net/web.html](https://beatwave.de5.net/web.html) in a current browser. Nothing to install.

## Building from source

### Android app

```bash
git clone https://github.com/vortexapps67/BeatWave.git
cd BeatWave
echo "sdk.dir=/path/to/your/android/sdk" > local.properties
```

BeatWave has two build variants: **FOSS** (no Google Play Services) and **GMS** (with Cast support).

```bash
./gradlew assembleUniversalFossDebug
./gradlew assembleUniversalGmsDebug
```

See the Android repository README and `docs/` folder for build variants, release builds and signing notes: [vortexapps67/BeatWave](https://github.com/vortexapps67/BeatWave).

### Website and web player

The static pages (`index.html`, `web.html`, `sync.html`, legal and help pages) need no build step. To preview locally:

```bash
npm run serve
```

`config.js` is generated at build time from environment variables — it is not committed. On Vercel the build command is `npm run build` (`node build-config.js`), which reads `FIREBASE_CONFIGS` or the individual `FIREBASE_*` keys and an optional `ADMIN_PASSWORD`. Copy `.env.example` to `.env` for local builds. `build-config.js` hashes `ADMIN_PASSWORD` with SHA-256 and writes only the hash into `config.js` for the on-site settings dashboard; the plaintext never reaches the browser.

`tw.css` is compiled from `tailwind.config.js` and `tailwind.input.css` for `web.html` and `sync.html`:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i ./tailwind.input.css -o ./tw.css --minify
```

## Security

The settings dashboard in `beatwave-admin.js` unlocks in the browser by comparing the SHA-256 of the passcode with `adminPasswordHash` from `config.js`. That keeps the passcode out of the shipped code, but it does **not** protect the database: the dashboard writes to Firebase Realtime Database with the public web config, so anyone who knows the database URL can write directly unless rules reject anonymous writes. Real access control must be enforced in Firebase:

- Restrict writes to the configuration keys (`announcementActive`, `announcement`, `tickerLink`, `downloadText`, `downloadLink`, `releaseSubtext`, `repoUrl`, `pcUrl`, `pcRepoUrl`, `supportEmail`) to authenticated admin users (`auth != null`), or move writes to a serverless function that verifies the admin credential.
- Keep read access limited to the keys the site actually displays. Rules along these lines (not deployed by this repository):

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "announcementActive": { ".read": true, ".write": "auth != null" },
    "announcement": { ".read": true, ".write": "auth != null" },
    "tickerLink": { ".read": true, ".write": "auth != null" },
    "downloadText": { ".read": true, ".write": "auth != null" },
    "downloadLink": { ".read": true, ".write": "auth != null" },
    "releaseSubtext": { ".read": true, ".write": "auth != null" },
    "repoUrl": { ".read": true, ".write": "auth != null" },
    "pcUrl": { ".read": true, ".write": "auth != null" },
    "pcRepoUrl": { ".read": true, ".write": "auth != null" },
    "supportEmail": { ".read": true, ".write": "auth != null" }
  }
}
```

- Rotate the Firebase web API keys and any previously exposed admin password; API keys and the old passcode were public in earlier commits or client code.

## Privacy

BeatWave needs no account and runs no ads, analytics or tracking. Preferences, web-player storage and Android downloads stay on the device. See the [Privacy Policy](https://beatwave.de5.net/privacy-policy.html) and [Terms & Conditions](https://beatwave.de5.net/terms.html).

## Community and support

- Discord: [discord.gg/spbuDTePSR](https://discord.gg/spbuDTePSR)
- Issues: [github.com/vortexapps67/BeatWave/issues](https://github.com/vortexapps67/BeatWave/issues)
- Help centre: [beatwave.de5.net/help.html](https://beatwave.de5.net/help.html)
- Email: [beatwave@gmail.com](mailto:beatwave@gmail.com)
- Developers: [beatwave.de5.net/developers.html](https://beatwave.de5.net/developers.html) — VortexApps, Patna, India: Akshansh Sinha and Aarav Sharma
- Credits: [beatwave.de5.net/credits.html](https://beatwave.de5.net/credits.html)
- Support the project: [vortexapps.vercel.app](https://vortexapps.vercel.app) · [Instagram @vortex.apps](https://instagram.com/vortex.apps)

## Special thanks

BeatWave stands on the shoulders of several open-source projects:

| Project | Description |
| --- | --- |
| [Metrolist](https://github.com/MetrolistGroup/Metrolist) & [Vivi Music](https://github.com/vivizzz007/vivi-music) | Foundational inspiration and architecture reference |
| [ArchiveTune](https://github.com/koiverse/ArchiveTune) | Material You UI inspiration |
| [Better Lyrics](https://better-lyrics.boidu.dev/) | Lyrics enhancement and synchronisation |
| [SimpMusic](https://github.com/maxrave-dev/SimpMusic) | Lyrics implementation reference |
| [Music Recognizer](https://github.com/aleksey-saenko/MusicRecognizer) | Audio recognition (BeatWave Find) |
| [Flow](https://github.com/a-edev/Flow) | AI queue generation engine (AI Hub) |
| [zemer-cipher](https://github.com/ZemerTeam/zemer-cipher) | YouTube cipher deobfuscation and PoToken generation |

## License

Licensed under [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html).
