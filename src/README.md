# Source of the 3D phone

`scene.js` is the scene and its scroll animation, `parts.js` the inside of the POCO F3, measured from teardown photos.
`art.py` writes the battery label and the printing on the back as SVG pages, which are then saved as pictures.

```bash
npm install three@0.188.0 esbuild
npx esbuild scene.js --bundle --minify --format=esm --define:TEST_AT=null --outfile=../scene.js
```
