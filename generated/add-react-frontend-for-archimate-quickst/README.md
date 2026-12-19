# ArchiMate Quickstart – HTML frontend

A small, dependency-free HTML/CSS/JavaScript viewer for the **ArchiMate Quickstart** model. It shows the model's elements grouped into layers (Actors, Applications, Data), with search, type filters and a details panel.

Note: the request title mentions React, but the selected technology is plain HTML, so this frontend uses plain HTML, CSS and JavaScript with no build step.

## Files

- `index.html` – page layout
- `styles.css` – styling, with a colour per layer
- `app.js` – model data and rendering logic

## Run

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Usage

- Type in the search box to filter elements by name or description.
- Use the checkboxes to show or hide element types.
- Click an element to see its details.

To change the model, edit the `model` object at the top of `app.js`.