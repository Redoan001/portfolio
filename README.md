<div align="center">

# MD Redoan: Portfolio

The personal portfolio of MD Redoan, a designer, visual artist, animator, illustrator, and video editor.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Remix](https://img.shields.io/badge/Remix-2-121212?logo=remix&logoColor=white)](https://remix.run/)
[![React](https://img.shields.io/badge/React-18-20232a?logo=react)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.161-000000?logo=threedotjs)](https://threejs.org/)

<img src="public/social-image.png" width="800" alt="Portfolio banner reading “MD Redoan, Designer” over an abstract teal 3D shape" />

</div>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Credits](#credits)
- [License](#license)

## Features

- Animated WebGL hero and interactive 3D device models
- Dark and light themes, with the visitor's choice saved in a cookie
- Project case studies, plus articles written in MDX
- Contact form with validation and a spam honeypot, delivered by Web3Forms
- Support for reduced-motion preferences
- Storybook for developing components in isolation

## Tech stack

| Area       | Tools                                                                         |
| ---------- | ----------------------------------------------------------------------------- |
| Framework  | [Remix](https://remix.run/), [React](https://react.dev/), [Vite](https://vite.dev/) |
| 3D, motion | [Three.js](https://threejs.org/), [Framer Motion](https://motion.dev/)        |
| Styling    | CSS Modules, PostCSS                                                          |
| Content    | [MDX](https://mdxjs.com/)                                                     |
| Forms      | [Web3Forms](https://web3forms.com/)                                           |
| Components | [Storybook](https://storybook.js.org/)                                        |
| Hosting    | [Cloudflare Pages](https://pages.cloudflare.com/)                             |

## Getting started

You need [Node.js](https://nodejs.org/) 20 or later, and npm.

```bash
git clone https://github.com/Redoan001/portfolio.git
cd portfolio
npm install
cp .env.example .env
cp .dev.vars.example .dev.vars
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site runs without real credentials, but the contact form needs a Web3Forms key to send messages.

## Environment variables

| Variable                    | Local file  | Purpose                                                              |
| --------------------------- | ----------- | -------------------------------------------------------------------- |
| `VITE_WEB3FORMS_ACCESS_KEY` | `.env`      | Sends contact form messages to the email address linked to the key   |
| `SESSION_SECRET`            | `.dev.vars` | Signs the theme cookie; use a long random string in production       |

Create an access key at [web3forms.com](https://web3forms.com/) using the address that should receive messages. The key is included in the browser bundle, which Web3Forms allows, and is read at **build time**, so rebuild the site after changing it.

Both local files are ignored by Git. Never commit your `SESSION_SECRET`.

## Scripts

| Command                    | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| `npm run dev`              | Start the development server on port 3000                |
| `npm run build`            | Create a production build in `build/`                    |
| `npm start`                | Serve the production build locally (run the build first) |
| `npm run deploy`           | Build and deploy the site to Cloudflare Pages            |
| `npm run dev:storybook`    | Start Storybook on port 6006                             |
| `npm run build:storybook`  | Build Storybook into `storybook-static/`                 |
| `npm run deploy:storybook` | Deploy the built Storybook to Cloudflare Pages           |

## Project structure

```text
.
├── .storybook/        Storybook configuration
├── app/
│   ├── assets/        Images, video, fonts, and 3D models
│   ├── components/    Reusable UI components and their stories
│   ├── hooks/         Shared React hooks
│   ├── layouts/       Navbar, project, article, and error layouts
│   ├── routes/        Pages, case studies, and MDX articles
│   ├── utils/         Shared helpers
│   ├── config.json    Name, role, disciplines, and site URL
│   └── root.jsx       App shell
├── functions/         Cloudflare Pages request handler
├── public/            Static files, icons, and social images
└── scripts/           Install and development helpers
```

## Customization

| To change                     | Edit                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| Name, role, and disciplines   | [`app/config.json`](app/config.json)                                                 |
| Hero name                     | [`app/routes/home/intro.jsx`](app/routes/home/intro.jsx)                             |
| Navigation and social links   | [`app/layouts/navbar/nav-data.js`](app/layouts/navbar/nav-data.js)                   |
| Featured projects             | [`app/routes/home/home.jsx`](app/routes/home/home.jsx)                               |
| About section                 | [`app/routes/home/profile.jsx`](app/routes/home/profile.jsx)                         |
| Colors, type, and spacing     | [`app/components/theme-provider/theme.js`](app/components/theme-provider/theme.js)   |
| Hero shape colors             | [`displacement-sphere-fragment.glsl`](app/routes/home/displacement-sphere-fragment.glsl) |

To add an article, create `app/routes/articles.<slug>.mdx` with `title`, `abstract`, `date`, and `banner` frontmatter.

## Deployment

The site is set up for Cloudflare Pages, in a project named `portfolio`.

1. Sign in with `npx wrangler login`.
2. Set the production session secret:

   ```bash
   npx wrangler pages secret put SESSION_SECRET --project-name portfolio
   ```

3. Make sure `.env` contains your Web3Forms key, then deploy:

   ```bash
   npm run deploy
   ```

If Cloudflare builds the site from Git instead, add `VITE_WEB3FORMS_ACCESS_KEY` as a build environment variable in the dashboard.

## Credits

This site is based on the open source [portfolio by Hamish Williams](https://github.com/HamishMW/portfolio), who created the original design and code. Some of the original case studies, articles, and profile content remain in this repository as placeholder material. That work belongs to Hamish Williams and should not be presented as anyone else's.

## License

The code is available under the [MIT License](LICENSE).
