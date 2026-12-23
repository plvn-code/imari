# IMARI — жіночий одяг, шоурум у Калуші (Instagram @imari_ua)

- Client: IMARI | Жіночий одяг, IG @imari_ua (1.1K, 104 posts since 26.10.2026). Bio: «SHOWROOM · м. Калуш,
  Л. Українки, 14 · Пн-Нд 10:00–19:00 · Доставка в межах України · Обмін та повернення · Замовлення в Direct ·
  Засновниця @ivanna_svyryd». Slogan from captions: «IMARI — виглядати дорого. Відчувати себе впевнено.» Partner brand
  STIMMA (Ukrainian). No phone, payment terms or carrier published — never invent them.
- Brief 2026-12-23: premium, expensive, beautiful, **white**, harmonious photo cards, examples **onebyone.ua +
  domino.ua**, **mobile first**.
- Ukrainian only, port **3118**, Chrome. Built by copying ~/Desktop/monoroom (+ avera build.py with FIX/prices) →
  **do not run `_ig/sync.sh`**. Fonts: Alegreya Sans + Playfair Display (domino), wordmark «IMARI».
- Catalogue: `scripts/catalog.py` — 52 models / 6 cats (dresses 9, suits 11, outer 4, knit 12, tops 9, bottoms 7).
  Card ratio **3:4**. Almost all posts are reels: frames carry the brand watermark → removed with
  `research/wm.py` (static strokes / white disc badge) + `research/wm2.py` (template match, light and dark logo,
  per frame); burnt-in captions → `research/caps.py y0 y1 <frame ids>` (paints whole text lines) or `CROP` above the
  caption. `research/orig/` held the untouched frames (deleted after the build with raw/).
  Many captions have no price → price=None («Ціну уточнюйте»). Replica logos (polo pony, alo, Loro-style script) are
  visible on some knit/fleece items — names of other brands are never written on the site.
- Home: hero (сукні / костюми / верхній одяг) → 2 big + 4 small tiles → новинки → trio (LILIT, Схід, IMARI × STIMMA)
  → reels (public/video) → suits rail → holiday banner (+ gift boxes) → showroom banner (map + Direct) → Instagram row.
- Checkout: «Доставка по Україні» or «Забрати в шоурумі» (pickup); order text copied → Direct (`site.chat = "direct"`).
- Screenshots: `node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]` (pass `0` for desktop).
- Live: https://imari-ua.vercel.app (Vercel vladgogal) + GitHub plvn-code/imari (public); redeploy `~/Desktop/_ig/ship.sh imari imari imari-ua`. Raw IG data: `~/Desktop/_ig/imari.json`, `research/ig.json` (captions).

# Client store built on the shared shop template

**Talk to the user in Russian.** The client section at the top of this file says who the client is, the languages and
the port. Read `docs/STATUS.md` first.

## How the site is put together
- Template source: `~/Desktop/_shoptpl` (white onebyone.ua style, from LAIMA/Brooklyn). Shared code is copied into a site
  with `~/Desktop/_ig/sync.sh <folder>` — it never touches the site's own files:
  `src/lib/site.ts` (facts, languages, currency, chat), `src/content.ts` (all brand copy), `scripts/catalog.py`,
  `src/data/`, `public/`, `src/app/site.css`, icons/OG image, `CLAUDE.md`, `docs/`. Fix shared bugs in the template, then sync.
- Languages: `site.langs` — first is the default (no URL prefix), the second (kz) lives under `/kz/…`.
  Texts are `{ ru, kz }`; `ru` is the **primary slot** (it holds Ukrainian on a Ukrainian site). Interface strings
  are Russian in code and go through `src/lib/ua.ts` on Ukrainian sites (`tr(lang, ru, kz, ua?)`).
- Orders: `/checkout` → `api/orders` → Telegram if `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID`, otherwise the order text is
  sent to the brand's chat (`site.chat`: WhatsApp prefilled; Direct/Telegram/Viber — text copied, chat opened).
- Wordmark = text (`site.logoText`), or a traced PNG via `site.logo` (CSS mask).

## Commands
```bash
./scripts/restart.sh                          # build + restart preview on the port in .port
npm run lint && npx tsc --noEmit              # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/prep.py <name>                 # ~/Desktop/_ig/<name>.json → research/ (posts since 2026-09-01)
$PY -I scripts/fetch.py covers|<code>…        # photos → research/raw/<code>_<i>.jpg (CDN links expire in days → re-scrape)
$PY -I scripts/frames.py <code>…              # 10 frames per reel → research/raw/<code>_f0…f9.jpg
$PY -I scripts/covers.py <sheet> · rows.py <sheet> <code>…   # contact sheets → research/sheets
$PY -I scripts/build.py                       # catalog.py + raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start]…       # muted loops → public/video
$PY -I scripts/brand.py "WORD" "SUBLINE" ed1 ed2 ed3   # icon, apple-icon, OG image
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Raw frames are deleted after a build (low disk).

## Rules
- Only facts from the brand's Instagram (bio, captions, highlights). No invented prices, sizes, addresses, history.
- Cards are 3:4 (`RATIO` in catalog.py); avoid frames with two people or items on hangers when a worn shot exists.
- Never put state-driven classes on a `[data-reveal]` element. Check 390 px and 1440 px (and the second language).
