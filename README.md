<!-- parable:beautified -->
<div align="center">

<h1>Lather</h1>

<p><strong>Barbershop — a CSS barber-pole + an interactive book-a-chair scheduler grid.</strong></p>

<p>
  <a href="https://bswxyz.github.io/lather/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-8b5cf6?style=flat-square&labelColor=1a1a1a"></a>
  <img alt="Family" src="https://img.shields.io/badge/family-Parable-ec4899?style=flat-square&labelColor=1a1a1a">
  <img alt="Stack" src="https://img.shields.io/badge/stack-HTML%2FJS-f5a623?style=flat-square&labelColor=1a1a1a">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square&labelColor=1a1a1a"></a>
</p>

<p>
  <a href="https://bswxyz.github.io/lather/"><b>Live demo</b></a>
  &nbsp;·&nbsp;
  <a href="https://bswxyz.github.io/lather/guide/">Build notes</a>
  &nbsp;·&nbsp;
  <a href="https://parable-three.vercel.app/templates">More templates</a>
</p>

<a href="https://bswxyz.github.io/lather/">
  <img src=".github/preview.jpg" alt="Lather — live preview" width="100%">
</a>

</div>

**Use this template** — copy the source into a new project:

```bash
npx degit bswxyz/lather my-app
```



A four-chair barbershop site — a pure-CSS barber-pole that actually turns, a keyboard-accessible
"book a chair" board, hand-drawn SVG barbers and product bottles, and a sharp old-school voice. Part
of the [Parable design showcase](https://parable-three.vercel.app).

---

## The concept

Lather is a fictional barbershop on the corner of 8th & Vine — four chairs, walk-ins welcome,
regulars expected. A barbershop sells the pole out front and the chair you sit in, so both are
_real_ on the page: the pole spins (a CSS rotating-helix illusion) and the booking board is a working
widget you can drive with a keyboard. Voice is sharp, old-school and warm: "A good cut outlasts a bad
week." "Walk-ins welcome, regulars expected."

## Design system

- **Palette — dark is the late-night shop, light is tiled daylight.** Tokens flip on
  `:root[data-theme]`: tile-black `#131010` ↔ cream `#f0eadb`, a tile-teal accent
  (`#33a89a` / `#1f7a70` graded for contrast), steel `--chrome`, and a brass `--warm` detail. A
  subway-tile grout grid and a warm bulb glow sit in a fixed background layer.
- **Type:** `Oswald` (condensed — the classic barbershop signage face) · `Inter` (body) ·
  `Space Mono` (prices, durations, opening hours, slot times). Signage, talk, measurements.
- **Signature flourish:** a **CSS barber-pole** — a `repeating-linear-gradient` whose
  `background-position` moves two stripe-periods per loop, so the diagonal helix appears to climb
  forever; reused tilted as a moving divider rule. Named ease `cubic-bezier(.2,.9,.24,1)` (the clean
  draw of a straight razor).
- **Voice:** sharp, old-school, warm. "No app, no upsell, no rush."

## Stack

- **Plain HTML / CSS / vanilla JS. No framework, no build step, no bundler, no CDN, no image files** —
  the pole is a gradient, the barbers and bottles are inline SVG, so the page has zero runtime
  dependencies.
- The **booking board** is built in `main.js` from a barbers/times/booked-set data model — every slot
  is a real, labelled `<button>`.
- Reveals, animated counters and the theme toggle are native `IntersectionObserver` +
  `requestAnimationFrame` + `localStorage`.

## Running it locally

No install — all paths are relative:

```bash
git clone https://github.com/bswxyz/lather
cd lather
python3 -m http.server 8000      # or: npx serve .
# open http://localhost:8000
```

## Structure

```
index.html          the page (semantic sections; .js gate for progressive enhancement)
styles.css          all styling — design tokens (both themes) live in :root at the top
main.js             theme toggle, reveals, counters, and the booking-board widget
guide/index.html    the "how it was built" write-up (self-contained, styled to match)
.nojekyll           tells GitHub Pages to serve files as-is
```

## Demo vs. real — what a production version would need

An intentionally-scoped demo. What's **fictional/mocked** today:

- **The shop, the barbers and the prices are fiction.** Names, specialties, years-on-the-chair,
  service prices, durations and opening hours are invented; the barber portraits and product bottles
  are illustrative SVG, not photography.
- **The booking board sends nothing.** It builds a live grid, lets you select a free chair and holds
  it on screen — but there's no calendar behind it. The pre-booked slots are hard-coded, not read from
  availability. A real version needs a scheduling backend (a calendar API / serverless function),
  live availability, double-booking prevention and an SMS/email confirmation.
- **No commerce.** The product shelf is display-only; a real shop needs a cart, checkout and payments.
- **No analytics, no CMS.** Copy, cuts and products are hand-edited HTML.

What's **real** and reusable as-is: the CSS barber-pole (with its seamless loop, glass shading and
reduced-motion freeze), the moving divider rule, the whole keyboard-accessible booking board (grid
build, single-select, service chips, live summary, demo confirm), the full light/dark theming, and
the entire responsive / reduced-motion / keyboard layer.

## License

[MIT](LICENSE). Design & build by **Parable**.
