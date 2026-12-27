# johnmart19.github.io

The source of [johnmart19.github.io](https://johnmart19.github.io/), my site about Android 17 for the POCO F3.

| Page | What it shows |
| --- | --- |
| [Main page](https://johnmart19.github.io/) | What the builds add, all sources with commands to copy, other projects |
| [Inside](https://johnmart19.github.io/inside/) | The phone in 3D: open it, tap a part, read what it does |
| [Tools](https://johnmart19.github.io/tools/) | Tools for Android apps, Xiaomi firmware and AI agents |

## The 3D phone

There is no 3D model file. The phone is drawn in JavaScript with [three.js](https://threejs.org/), and pictures are used only for the screens, the battery label and the printing on the back. The date on the home screen is written by the page, so it is always the current one. Without WebGL 2 or JavaScript, the pages show screenshots and text instead.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html`, `inside/`, `tools/`, `404.html` | The pages, as plain HTML |
| `site.css`, `site.js` | The style, copy buttons, tool search and dates of the last changes |
| `src/scene.js` | The phone and its movement as you scroll |
| `src/parts.js`, `src/alioth.js` | The inside of the phone and its main board |
| `src/explore.js` | The viewer on the Inside page |
| `src/layout.json` | Camera positions and part offsets |
| `src/art.py` | Draws the battery label and the back printing |
| `scene.js`, `explore.js`, `shared-*.js` | Built from `src/`. Do not edit these |

## Change it

The pages need no build step. GitHub Pages serves the files as they are, so edit the HTML or CSS directly.

After a change in `src/`, build the 3D code again:

```bash
cd src
npm install three@0.188.0 esbuild
npx esbuild scene.js explore.js --bundle --splitting --minify --format=esm --target=es2022 \
  --define:TEST_AT=null --define:EDIT=false '--chunk-names=shared-[hash]' --outdir=..
```

Delete the old `shared-*.js` if its name changed. Then change the `?v=` value in the HTML files, so browsers load the new version.

To see it locally, run `python3 -m http.server` in the top folder and open http://localhost:8000.
