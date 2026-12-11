# Krushi Raj Tula - portfolio.

This repository is for my portfolio, which is hosted on __Cloudflare Workers__ at [`krushi.dev`](https://krushi.dev)

This repo has two projects:
  - Main portfolio site ([Portfolio](https://krushi.dev)) and
  - Mini Terminal project ([Mini Terminal](https://krushi.dev/mini-terminal))

## Project structure and directories

  - `portfolio` this directory is for main portfolio. This is created using [Gatsby](https://gatsbyjs.org).
  - `terminal-app` this directory contains the files related to Mini Terminal project and it is only dependent on [Vue.js](https://vuejs.org/). Everything else which is required for the terminal editor, command parser and executor are implemented from scratch using my own strategies and data structures.
  - `resume` this directory contains my resume files and will be used during deployment.

## Setting up the project

  - Run `yarn install:all` in the root directory to install dependencies for both apps.
  - `yarn build && yarn copy` - builds both apps into `portfolio/public`, the directory that gets deployed.
  - `yarn verify:deployment` - checks that both apps, the 404 page and the terminal assets are present.

## Deployment

The site is a static assets Worker on Cloudflare, configured in `cloudflare.config.ts`. Cloudflare Workers Builds is connected to this repository and deploys on every push:

  - A push to `dev` runs `yarn ci:build` and then `yarn deploy`, which publishes `portfolio/public` to [`krushi.dev`](https://krushi.dev).
  - A push to any other branch runs `yarn ci:build` and then `yarn deploy:preview`, which publishes a preview with its own URL.

`yarn ci:build` installs the dependencies of both apps, builds them, copies the resume files and verifies the output. Building only `portfolio` is insufficient: Mini Terminal must also be built before publishing. The build needs Yarn 1 and Node 22, which are pinned by `packageManager` in `package.json` and by `.nvmrc`.

`yarn deploy` also works from a local machine after `yarn ci:build`, once you are signed in with `cf auth login`. It publishes straight to production, so only run it when ready to publish.

### Setting up Portfolio project

  - Make sure you have installed all dependencies.
  - `yarn develop` - starts a development server
  - `yarn build` - builds all files required for production

### Setting up Mini Terminal Project

  - Make sure you have installed all dependencies.
  - `yarn serve` - starts a development server
  - `yarn build` - builds all files required for production

### Credits and inspirations

> Theme for portfolio is inspired from [Aravind Balla](https://github.com/aravindballa)'s [portfolio](http://aravindballa.com).
