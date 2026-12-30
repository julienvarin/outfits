# outfits

A wardrobe on one white page. Tap a piece to see it big, hold it to drag it into a fit, save the fit. Plain HTML, CSS and JS, no build step.

Run it: `python3 -m http.server 8000`, then open http://localhost:8000.

- `app.js`: grid, filters, fits, dragging, adding photos.
- `store.js`: where things are saved. In this browser for now; a database would be another object with the same four functions.
- `cut.js`: finds the clothes in a photo and removes the background, on the device. Uses the model in `model/` (SegFormer B2 clothes, run with ONNX Runtime Web).
- `data.js`: clothes that ship with the page. Empty, because this repository is public.
- `icons/`: the glossy clothing types, rendered from `tools/icons/models.html`.
- `figure.js` (kept out of this public repository, it is a likeness): the 3D figure. The page loads it when the fit first opens and calls `Figure.create(element)`, then `wear(pieces)`. Without it the fit is laid flat.
- The look follows `docs/DESIGN.md` in the habits repository.
