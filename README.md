# <img src="firefox/icons/icon-addon.svg" alt="" height="64" align="center"> YouTube TV on PC

Cast YouTube from your phone to your PC. Smart TV mode for YouTube in Firefox, Chrome and Edge, with up to 4K at 60fps.

[![Mozilla Add-on Version](https://img.shields.io/amo/v/youtube-tv-spoofer?label=version)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)
[![Mozilla Add-on Users](https://img.shields.io/amo/users/youtube-tv-spoofer?color=yellow)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)
[![Mozilla Add-on Rating](https://img.shields.io/amo/rating/youtube-tv-spoofer)](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/reviews/)
[![GitHub Issues](https://img.shields.io/github/issues/Aglomation/youtube-tv-spoofer)](https://github.com/Aglomation/youtube-tv-spoofer/issues)
[![GitHub Repo stars](https://img.shields.io/github/stars/Aglomation/youtube-tv-spoofer?style=flat)](https://github.com/Aglomation/youtube-tv-spoofer/stargazers)

> [!NOTE]
> This extension was formerly called YouTube TV Spoofer. It is not associated with or endorsed by YouTube or Google.
> It opens the TV version of regular YouTube, which is different from the paid YouTube TV subscription.

## 🚀 Installation

Install it from your browser's extension store:

- **[Firefox Add-Ons](https://addons.mozilla.org/firefox/addon/youtube-tv-spoofer/)**
- **[Chrome Web Store](https://chromewebstore.google.com/detail/jhpabcgbogdmgmohcddjpeobnghfnkca)**
- **Edge Add-Ons** (coming soon)

Then click the toolbar button or open [youtube.com/tv](https://www.youtube.com/tv).

Do you prefer to build it yourself? See [🔒 Building from source](#-building-from-source) below.

## ✨ Features

<table>
<tr>
<td width="50%"><img src=".github/assets/interface.png" alt="YouTube's TV home screen in a desktop browser"></td>
<td width="50%"><h3>The TV interface on your PC</h3>YouTube blocks desktop browsers from youtube.com/tv. This extension unlocks it, so you get the same big-screen interface as on a smart TV or console. It works great from the couch with just a keyboard.</td>
</tr>
<tr>
<td width="50%"><h3>Up to 4K at 60fps</h3>Without the 4K fix, the TV interface tops out at 720p30. Auto quality follows your window size, but you can pick 2160p yourself in the quality menu. HDR is only used on HDR screens, which keeps colors from looking washed out.</td>
<td width="50%"><img src=".github/assets/quality.png" alt="Quality menu with options up to 2160p60"></td>
</tr>
<tr>
<td width="50%"><img src=".github/assets/cast.png" alt="Link with TV code screen in the TV settings"></td>
<td width="50%"><h3>Cast from your phone to your PC</h3>On your PC, open <b>Settings &gt; Link with TV code</b> in YouTube TV. Then tap the cast icon in the YouTube app on your phone, choose <b>Link with TV code</b> and enter the code.</td>
</tr>
</table>

## 🧠 How it works

- **The spoof** changes the `User-Agent` header to a Nintendo Switch, but only for `youtube.com/tv*` requests. Firefox does this in `firefox/background.js`, while Chrome and Edge use `chrome/rules.json`.
- **The 4K fix** is in `shared/content.js`. The TV app checks what the browser can play with trick questions like `width=99999`. Browsers say yes to everything, so YouTube falls back to 720p30. The script answers like a real 4K TV instead.
- **The toolbar button** jumps to your open TV tab or opens a new one. It shows "ON" while the spoof is active.

## 🛡️ Privacy and permissions

The extension doesn't collect, store or send anything. Other sites and tabs are left alone.

| Permission | Why |
| --- | --- |
| `*://www.youtube.com/tv*` | Only run on the YouTube TV page (header change and the 4K script) |
| `webRequest` + `webRequestBlocking` (Firefox) | Change the `User-Agent` header before it's sent |
| `declarativeNetRequestWithHostAccess` (Chrome and Edge) | The same thing, the way Chrome wants it done |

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

`build.mjs` puts them together in `dist/firefox` and `dist/chrome`, then zips them for the stores.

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
