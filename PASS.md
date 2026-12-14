# 8NAP Patron Pass 2027 · Canvas v4

This is a local review build for [256ART](https://docs.256.art/artist-documentation/generative-art-template/). The starting point was [Martibis/256ART-generative-art-template at 0ccea3f](https://github.com/Martibis/256ART-generative-art-template/tree/0ccea3f4a7c8411bec887ef819a9a7c1a37aefdd). The viewer selects vanilla JavaScript. The template emulator and ethers dependency are unchanged.

## Changes for review

Brushed silver, champagne gold and volcanic stone respond individually to the turn. Drag horizontally to turn the pass, hold to inspect it, then release to ease back into the loop. No input is needed for autoplay or thumbnail generation.

## Files for the Artist Portal

Use just these two files after review. Select no artwork libraries.

| File | Bytes | Purpose |
| --- | ---: | --- |
| `upload/artwork.js` | 14,248 | Minified Canvas 2D animation with all drawing data |
| `upload/traits.json` | 75 | Fixed Year trait with value 2027 and weight 10000 |

All holders see the same 10-second 4:3 loop. Token ID, owner and hash do not alter it. Year is the only proposed metadata trait. The year drawn on the pass is an outline, so changing the trait alone will leave the artwork unchanged. This package contains no contract, supply limit, claim logic or deployment configuration.

## Review locally

From this folder run `python3 -m http.server 8080 --bind 127.0.0.1`. Open [the viewer](http://127.0.0.1:8080/) or [the batch generator](http://127.0.0.1:8080/batch-generator.html). The template expects this folder to be the server root. The batch page uses third-party scripts for downloading ZIP files. The artwork itself makes no requests. The adjacent standalone preview provided to Jesse runs the exact minified script without the emulator.

The live artwork uses one visible canvas. A second, detached canvas holds the completed front frame in `window.rendered` so delayed captures always get the same view. Resizing regenerates the preview at the new dimensions. Time drives the animation independently of refresh rate.

The source in `scripts/artwork.js` unpacks six Base64 geometry streams once. They preserve the prior vector study’s outlines for the large 8, wordmark, title, year, reverse inscription and seams. Each stream uses move, line, quadratic and close operations and quarter-unit point deltas. No font files, SVG markup, embedded pictures, video, p5.js or WebGL are required. The metal, stone and light are drawn procedurally. This interpretation can differ slightly from the approved MP4, especially at grazing angles.

## Rebuild and verify

Edit the readable files in `scripts/`. Regenerate the two upload files from the repository root with Node.js and Terser 5.51.2.

```sh
npx --yes terser@5.51.2 scripts/artwork.js --compress passes=2 --mangle --output upload/artwork.js
node -e "require('fs').writeFileSync('upload/traits.json',JSON.stringify(require('./scripts/traits.json')))"
```

Local checks covered source and minified rendering, the 0 and 10 second endpoints, a high-density phone viewport, landscape resizing, and 13 captures in the template batch generator at three sizes. The renderer fills the projected silhouette before drawing the face and spine. Local checks with the background removed covered interior opacity through the full loop and both edge-on transitions. To inspect them, drag the card slowly through each side view. The raised metal should remain visible only beyond the graphite edge. The 256ART Artist Portal pre-release test is pending. Check the preview and the live loop there before any deployment.

The included template license applies to the upstream template. The artwork and 8NAP brand assets are supplied for project review. The bundled ethers dependency has its own license in `dependencies/`.
