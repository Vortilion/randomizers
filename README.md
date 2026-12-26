# Randomizers

`Randomizers` is an Angular 21 application that hosts multiple boardgame setup randomizers behind a shared dashboard.

Current sub-applications:

- `GWT Argentina` at `/randomizers/gwt-argentina`
- `GWT 2nd Edition` at `/randomizers/gwt-2nd-edition`
- `GWT New Zealand` at `/randomizers/gwt-new-zealand`
- `Shallow Sea (Riffwelten)` at `/randomizers/shallow-sea`
- `Res Arcana` at `/randomizers/res-arcana`
- `Earth (Erde)` at `/randomizers/earth`
- `Andromeda's Edge` at `/randomizers/andromedas-edge`
- `Cartographers (Der Kartograph)` at `/randomizers/kartograph`

## Stack

- Angular 21
- Angular Material 21
- Transloco for i18n
- Tailwind CSS 4
- Service worker support for production builds

## Development

Install dependencies and start the local dev server:

```bash
npm install
npm start
```

The app runs at `http://localhost:4200/` by default.

## Scripts

- `npm start`: run the Angular dev server
- `npm run build`: create a standard build
- `npm run build:prod`: create the GitHub Pages production build for `https://vortilion.github.io/randomizers/`
- `npm run watch`: rebuild on file changes in development mode
- `npm test`: run the test suite
- `npm run test:ci`: run tests once without watch mode
- `npm run lint`: run linting

## Routing

The application uses a parent route at `/randomizers`:

- `/randomizers`: dashboard
- `/randomizers/gwt-argentina`: Great Western Trail Argentina randomizer
- `/randomizers/gwt-2nd-edition`: Great Western Trail 2nd Edition randomizer
- `/randomizers/gwt-new-zealand`: Great Western Trail New Zealand randomizer
- `/randomizers/shallow-sea`: Shallow Sea (Riffwelten) randomizer
- `/randomizers/res-arcana`: Res Arcana randomizer
- `/randomizers/earth`: Earth setup randomizer (solo and 2–5 players)
- `/randomizers/andromedas-edge`: Andromeda's Edge faction choices, starting player or solo opponent, and setup instructions (1–4 players; including expansion factions; solo requires Escalation)
- `/randomizers/kartograph`: Cartographers base-game map side and scoring-card setup randomizer

## Deployment

The production build is configured for GitHub Pages under the `randomizers` repository:

```bash
npm run build:prod
```

The build output is written to `dist/browser/`, and the script also copies `index.html` to `404.html` so client-side routing works on GitHub Pages.

## Notes

- The selected language is saved in browser local storage and shared across the dashboard and all randomizers. On the first visit, the supported browser language (or English) is saved as the default. An unsupported saved value falls back to English.
- Player counts, expansions and other setup choices are not saved and reset when a randomizer is reopened.
