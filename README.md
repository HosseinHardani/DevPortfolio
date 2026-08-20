# Hossein Hardani — Portfolio

A dark-themed, bilingual (English / Persian) developer portfolio for **Hossein Hardani**,
a backend developer specializing in Python & FastAPI, expanding into full-stack development.

## Concept

The design leans into the subject: a backend/systems engineer. The hero reads like a
terminal session (`$ whoami`), section headers are styled like request lines
(`GET /about · 200`), and the skills panel is styled like resource meters —
a nod to the "Linux System Monitor" project. Accent color is a warm terminal
amber against a near-black navy surface, with a cool cyan used sparingly for
links and status.

## Structure

```
index.html      Semantic markup, SEO meta, data-i18n hooks
css/style.css   Design tokens, layout, responsive rules, animations
js/i18n.js      English + Persian copy, keyed by data-i18n
js/script.js    Language/RTL toggle, terminal typing effect, scroll reveals,
                animated skill meters, live GitHub stats, contact form
```

## Language toggle

Click **EN / FA** in the nav to switch language. Persian mode flips the
document to `dir="rtl"` and swaps the type system to Vazirmatn; code-like
labels (`GET /about`) stay left-to-right so paths don't reverse.

## GitHub stats

The GitHub section fetches live public data for `HosseinHardani` from the
GitHub REST API (`api.github.com/users/HosseinHardani`) client-side, with a
static fallback if the request fails or is offline.

## Contact form

The contact form is front-end only. Update `CONTACT_EMAIL` at the top of
`js/script.js` with a real address, or wire the `<form>` up to a backend /
form service of your choice — it's built to degrade gracefully either way.

## Running locally

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```
