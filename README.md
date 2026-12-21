# <img src="firefox/icons/icon-addon.svg" alt="" height="64" align="center"> YouTube TV on PC

Smart TV mode for YouTube in Firefox, Chrome and Edge, with 4K 60fps and casting from your phone.

[![Mozilla Add-on Version](https://img.shields.io/amo/v/youtube-tv-spoofer?label=version)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)
[![Mozilla Add-on Users](https://img.shields.io/amo/users/youtube-tv-spoofer?color=yellow)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)
[![Mozilla Add-on Rating](https://img.shields.io/amo/rating/youtube-tv-spoofer)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/reviews/)
[![GitHub Issues](https://img.shields.io/github/issues/Aglomation/youtube-tv-spoofer)](https://github.com/Aglomation/youtube-tv-spoofer/issues)
[![GitHub Repo stars](https://img.shields.io/github/stars/Aglomation/youtube-tv-spoofer?style=flat)](https://github.com/Aglomation/youtube-tv-spoofer/stargazers)

> [!NOTE]
> Formerly called YouTube TV Spoofer. This extension is not associated with or endorsed by YouTube or Google.
> It opens the TV version of regular YouTube, not the paid YouTube TV subscription.

## 🚀 Installation

Install from your browser's extension store:

- **[Firefox Add-Ons](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)**
- **Chrome Web Store** (coming soon)
- **Edge Add-Ons** (coming soon)

Then click the toolbar button or open [youtube.com/tv](https://www.youtube.com/tv).

Prefer to build from source? See [🔒 Building from source](#-building-from-source) below.

## ✨ Features

<table>
<tr>
<td width="50%"><img src=".github/assets/interface.png" alt="YouTube's TV home screen in a desktop browser"></td>
<td width="50%"><h3>The TV interface, on your PC</h3>YouTube blocks desktop browsers from youtube.com/tv. This unlocks it, so you get the same big-screen interface as on a smart TV or console. Works great from the couch with just a keyboard.</td>
</tr>
<tr>
<td width="50%"><h3>Up to 4K at 60fps</h3>Without the extension's 4K fix, the TV interface tops out at 720p30. Auto quality follows your window size, and you can pick 2160p yourself from the quality menu. HDR is only used on HDR screens, so colors don't look washed out.</td>
<td width="50%"><img src=".github/assets/quality.png" alt="Quality menu with options up to 2160p60"></td>
</tr>
<tr>
<td width="50%"><img src=".github/assets/cast.png" alt="Link with TV code screen in the TV settings"></td>
<td width="50%"><h3>Cast from your phone</h3>Open <b>Settings &gt; Link with TV code</b> on youtube.com/tv. In the YouTube app on your phone, tap the cast icon, choose <b>Link with TV code</b> and enter the code.</td>
</tr>
</table>

## 🧠 How it works

- **The spoof** changes the `User-Agent` header to a Nintendo Switch, only for `youtube.com/tv*` requests. Firefox does it in `firefox/background.js`, Chrome and Edge do it with `chrome/rules.json`.
- **The 4K fix** is in `shared/content.js`. The TV app checks what the browser can play with trick questions like `width=99999`. Browsers say yes to everything, so YouTube falls back to 720p30. The script answers like a real 4K TV instead.
- **The toolbar button** jumps to your open TV tab or opens a new one, and shows "ON" while the spoof is active.

## 🛡️ Privacy and permissions

Nothing is collected, stored or sent anywhere. Other sites and tabs are untouched.

| Permission | Why |
| --- | --- |
| `*://www.youtube.com/tv*` | Only run on the YouTube TV page (header change and the 4K script) |
| `webRequest` + `webRequestBlocking` (Firefox) | Change the `User-Agent` header before it's sent |
| `declarativeNetRequestWithHostAccess` (Chrome and Edge) | Same thing, the way Chrome wants it done |

## 🔒 Building from source

If you don't want to trust the store release, you can build the extension yourself.

**Prerequisites:** [Git](https://git-scm.com), [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io)

```bash
git clone https://github.com/Aglomation/youtube-tv-spoofer.git
cd youtube-tv-spoofer

pnpm install
pnpm build
```

The zips and the unpacked versions both end up in `dist/`. To install it manually:

- **Chrome / Edge:** go to `chrome://extensions` or `edge://extensions`, enable **Developer mode**, click **Load unpacked** and select the `dist/chrome` folder.
- **Firefox:** go to `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and select the Firefox zip. Firefox removes temporary add-ons when it restarts.

## 👨‍💻 Development

| Folder | What's in it |
| --- | --- |
| `shared/` | Used by both versions: the 4K script, plus the name, version and description in `manifest.json` |
| `firefox/` | Only for Firefox |
| `chrome/` | Only for Chrome and Edge, including their own name for the extension |

`build.mjs` puts them together in `dist/firefox` and `dist/chrome`, and zips both for the stores.

### Setup

```bash
git clone https://github.com/Aglomation/youtube-tv-spoofer.git
cd youtube-tv-spoofer

pnpm install
```

### Chrome / Edge

```bash
pnpm build
```

Then go to `chrome://extensions` or `edge://extensions`, enable **Developer mode**, click **Load unpacked** and select the `dist/chrome` folder. After rebuilding, just click the reload icon.

### Firefox

```bash
pnpm dev
```

This builds the extension and opens it in a temporary Firefox. After changing a file, run `pnpm build` in another terminal and it reloads by itself.

> [!NOTE]
> The temporary Firefox uses its own profile, so you have to sign in to YouTube again each time.

`pnpm dev` doesn't work with LibreWolf, because it blocks remote debugging. There, run `pnpm build`, go to `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and select `dist/firefox/manifest.json`. After rebuilding, click **Reload** on the same page.

## 🤝 Contributing

Contributions are always welcome!

Please run `pnpm lint` before opening a pull request.

## 📜 License

AGPL-3.0-only
