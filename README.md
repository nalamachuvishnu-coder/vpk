<div align="center">

# Vishnu Nalamachu | Portfolio

A responsive personal portfolio that shows my projects, skills and contact details.

[Live site](https://YOUR_SITE_URL) · [Report a bug](https://github.com/YOUR_GITHUB_USERNAME/Portfolio/issues) · [Request a feature](https://github.com/YOUR_GITHUB_USERNAME/Portfolio/issues)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Bootstrap](https://img.shields.io/badge/React_Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

## Features

- One-page layout with About, Projects and Contact sections
- Fully responsive: phone, tablet and desktop
- All content lives in one file (`src/data.js`), so it is easy to update
- Keyboard-friendly and respects reduced-motion settings

## Getting started

You need [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/).

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/Portfolio.git
cd Portfolio
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The page reloads when you save changes.

## Make it yours

1. Open `src/data.js` and change your name, bio, skills, projects, email and links.
2. Change colors at the top of `src/index.css` (the `:root` block).
3. Run `npm run build` to create a production build in the `build` folder.

## Deploy

Push the repo to GitHub, then import it on [Vercel](https://vercel.com). It detects Create React App automatically.

## Project structure

```
public/index.html        page shell and fonts
src/data.js              your content
src/components/          Navbar, Hero, About, Projects, Contact, Footer
src/App.css, index.css   styles
```
