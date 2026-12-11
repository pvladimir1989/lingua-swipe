# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.13.2 create --template minimal --types ts --no-install .
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Texts

All lesson texts live in `static/content.json`. The app loads this file at startup: first the copy cached on the device, then the fresh one. In the Android app a bundled copy is the fallback when there is no network.

To change the texts, edit `static/content.json` and push to `main`. GitHub Pages republishes the file in a couple of minutes, and both the web app and the installed Android app pick it up on the next launch. No new APK is needed.

`npm run check` validates the file; the same check runs in both GitHub workflows. The structure follows `src/lib/types/index.ts`: books → lessons → sections, with lines in `es` and `ru` and optional `en`, `fr`, `ar`.
