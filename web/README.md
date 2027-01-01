# homepage/web/ — the BloodBank landing page, in Blood

The page in `homepage/site/` is built from Blood code here, and its two demos and the moving cells in the hero run as WebAssembly compiled from this code too.

    sh homepage/web/build.sh        # needs Blood 0.0.30+ with wasm32-unknown-unknown
    cd homepage/web && blood test   # 19 tests: brief, sandbox rules, cells, generator
    cd homepage/web && blood lint

| Path | What it is |
|---|---|
| `core/` | The facts and the logic, shared by both builds: the README's features, screenshots, token table, sandbox lists and test notes (`lib.blood`), the `brief` shortening demo (`brief.blood`), and the rule checker behind the sandbox demo (`cage.blood`) |
| `wasm/` | `blood build --target wasm32-unknown-unknown --emit cdylib` → `out/bb.wasm` (about 90 KB). Exports `bb_brief`, `bb_cage`, `bb_cells_init`, `bb_cells_step` |
| `gen/` | A native Blood program that fills `template.html` with the same facts and writes `site/index.html`, `index.md`, `llms.txt`, `ai-agent-instructions.md`, `robots.txt`, `sitemap.xml`, and `site/wasm.js` (the wasm module as base64) |
| `template.html` | The page skeleton with `{{MARKER}}` places for what `gen` fills |

Done by hand and not generated: `site/style.css` (the visual layer), `site/app.js` (thin glue: calls the wasm exports, paints the hero canvas), `site/favicon.svg`, `site/og.png`, and `site/assets/pictures/` (the README's screenshots as PNG, copied, and as lossless WebP).

## The wasm call shape

Blood 0.0.30 on `wasm32-unknown-unknown` passes only slice arguments reliably across `@export`: a scalar after a slice arrives as 0/NaN, and writes into a `mut [f32]` are lost. So every export takes byte slices only (`inp: [u8], mut out: [u8]` or `mut buf: [u8], params: [u8]`), with numbers packed little-endian in a parameter buffer, and `app.js` uses `blood_alloc`/`blood_free` and reads/writes through `DataView`. The `f32` cell physics therefore stores coordinates as f32 bits in a `[u8]` buffer.

## Facts

Every fact and number comes from `README.md` at the repository root, through `core/lib.blood`. If the README changes, change `core` and run `sh homepage/web/build.sh` again; the HTML and the Markdown twins are made from it in the same run.

## Publishing

`.github/workflows/pages.yml` puts `homepage/site/` on https://ngmisl.github.io/bloodbank/ whenever it changes on `main`. Commit the built files.
