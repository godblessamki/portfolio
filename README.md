# Samuel Kouřil: portfolio

Source of [samuelkouril.com](https://samuelkouril.com/), a one-page portfolio in plain HTML, CSS and JavaScript.

The background is a Vice City style dusk. The sun sets as you scroll, the city lights come on, and the moon is up by the time you reach the contact section.

## Structure

The page follows a standard order: About, Projects, Skills, Education, Contact.

```text
index.html                  Page markup, hero, about and contact text
CNAME                       Custom domain
favicon.svg
src/
  styles.css                Design tokens, scene, layout and motion
  portfolioData.js          Projects, skills and education
  projectArt.js             One SVG illustration per project
  main.js                   Rendering, filters, project details, navigation
  scene.js                  Scroll-driven sunset and water canvas
  portfolioLogic.js         Pure functions (filtering, scroll progress)
  portfolioLogic.test.js    Unit tests
  palm-*.svg, skyline*.svg  Scene artwork
```

## Updating content

The [GitHub profile README](https://github.com/godblessamki/godblessamki) is the source of truth.

- **Projects, skills, education:** edit `src/portfolioData.js`. A new project also needs an illustration with the same id in `src/projectArt.js`; the tests check this.
- **Hero, about, contact:** edit `index.html`.

## Running it

The site needs no build step. Serve the folder with any static server:

```bash
python3 -m http.server 3000
```

Or use the Vite dev server:

```bash
npm install
npm run dev
```

Run the tests with `npm test` (Node.js 18 or newer).

## Deployment

GitHub Pages serves the `main` branch at the domain in `CNAME`.

## Accessibility

Keyboard navigation, visible focus, a skip link and native dialogs are built in. Visitors who prefer reduced motion get a still scene without animations.

## License

[MIT](LICENSE)
