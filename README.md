# Portfolio of Ashir Khan

Plain HTML, CSS and JavaScript. Change the text in `build.py`, then run `python3 build.py`, which writes `index.html` and `projects.html`.

- `site.js`: dark and light, the line between the cards
- `img/`: rendered in Blender with Python, in the colours of the site (the accent is `--acc` in `style.css`)

Built with AI-assisted development.

## Ask about my projects

The question box on the projects page is answered by a small open model (Gemma 4) on Cloudflare Workers AI. The code is in `ask/`.

- The model may only use the notes in `ask/facts.js`. Code checks every number in an answer against those notes, and an answer that fails twice becomes "I don't know".
- `node --test ask/worker.test.mjs` runs the unit tests. `node ask/questions.mjs <worker address>` asks the running worker real and tricky questions.
- To deploy: `npx wrangler deploy` inside `ask/`, then put the worker's address in `API` in `build.py`.
