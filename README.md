# outfits

A wardrobe on one white page. Tap a piece to see it big, hold it to drag it into a fit, save the fit. Plain HTML, CSS and JS, no build step.

Run it: `python3 -m http.server 8000`, then open http://localhost:8000.

- `app.js`: grid, filters, fits, dragging, adding photos.
- `store.js`: where things are saved. In this browser for now; a database would be another object with the same four functions.
- `cut.js`: finds the clothes in a photo and removes the background, on the device. Uses the model in `model/` (SegFormer B2 clothes, run with ONNX Runtime Web).
- `forms/` and `forms.js`: one fixed shape per type and fit (t-shirt, long sleeve, slim, normal and baggy trousers, and so on). Each picture holds only light and folds; most are drawn with FLUX.2 klein (Apache 2.0) from `tools/shapes/prompts.json`, then cut out by `tools/shapes/cutnew.py`.
- `words.js`: French and English.
- `paint.js`: lays a piece's look (colour, stripes, pattern, print) on its shape.
- Everyone's clothes are in their own account, none are in this repository. A page can ship with some: a `data.js` with `SEED` and `SEED_FITS`, loaded before `app.js`.
- `icons/`: the clothing types, rendered from `tools/icons/models.html`.
- `figure.js`: the 3D figure. The page loads it when the fit first opens and calls `Figure.create(element)`, then `wear(pieces)`. Without it the fit is laid flat.
- `tools/`: how the shapes and icons were made, and the page check (`ui.mjs`).
- The look follows `docs/DESIGN.md` in the habits repository.

Pushing to `main` puts it live with GitHub Pages.

## Accounts
- `store.js` keeps a signed-in person's clothes in Supabase, `smart.js` has the sign-in, the photo reading and how the figure looks. Accounts are off while `CLOUD` in `store.js` is empty.
- `supabase/schema.sql` is the database: each person sees only their own rows, and an account needs an invite. `supabase/functions/wardrobe` runs on Supabase and asks Claude Haiku to read photos. Its `ANTHROPIC_API_KEY` is a secret there and must never be in this repository.
