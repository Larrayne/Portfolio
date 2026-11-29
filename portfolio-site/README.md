# Portfolio Site

The portfolio is a Vue 3 single-page application built with Vite and Vue Router.

## Requirements

- Node.js 22
- npm

## Development

From this directory, install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

Run the frontend tests and production build with:

```sh
npm test -- --run
npm run build
```

The production build is written to `dist/`. The Vite configuration uses `/Portfolio/` as the base path for production builds on GitHub Pages.

Project cards include short, static code excerpts with links to the original files on GitHub. When a project's source changes, update the corresponding excerpt and file path in `src/pages/Projects.vue`.

## Deployment

The GitHub Pages workflow builds and deploys this site when changes are pushed to the repository's `master` branch. It uses `npm ci` to install the versions recorded in `package-lock.json`.

## Visual refresh

The portfolio has been refreshed with a blush-pink, burgundy and rose-gold editorial style inspired by the supplied design references. The home page now highlights the existing Portfolio Site, Waste Sorting App and PC Setup Assistant projects, followed by an introduction and technical skills preview. The About page has a matching profile, skills and approach layout.

The portrait image in `src/assets/larrayne-portrait.png` is cropped from the supplied visual reference. Replace it with a preferred original portrait at any time; the home and About pages both use this shared asset.
