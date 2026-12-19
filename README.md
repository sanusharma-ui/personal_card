# Sanu’s universe

Next.js with the App Router, TypeScript, Tailwind CSS and ESLint.

## Getting started

Node.js 24 and npm are recommended.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Edit `src/data/content.ts` to change the text,
project descriptions, skill groups, and contact links. The contact links are
explicit placeholders: replace them before publishing. Project descriptions
are also placeholders, and skill groups are editable starter content.

The existing App Router setup is preserved. `Observatory` coordinates hash
navigation and camera transitions; `Starfield` owns the canvas lifecycle;
`Constellation` and `Star` render the navigation; `Panel` uses a native modal
dialog for focus trapping, Escape handling, and full-screen reading.

Links `/#home`, `/#about`, `/#projects`, `/#skills`, and `/#contact` open each
section directly. Browser back/forward restores sections; closing a direct
link returns to the sky. Keyboard users can Tab to a star and press Enter
or Space. Reduced motion disables transitions, parallax, and ambient animation.
The canvas pauses when the tab is hidden and caps device pixel ratio at 2.
Fraunces and Manrope are loaded through `next/font`; the first build needs
access to Google Fonts.

```sh
npm run lint
npm run build
npm start
```

On PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

Dependencies could not be installed during setup because registry access was blocked.
The first install resolves the latest Next.js and React releases and creates
`package-lock.json`; commit that lockfile to preserve the resolved versions.

## Validation status

Dependency installation was authorized and attempted, but `npm install`
failed with `EACCES` while fetching packages from `registry.npmjs.org` in this
restricted environment. This workspace still has no installed dependencies.
`npm run build` and `npm run lint` stop at missing `next` and `eslint`
executables. Build, type checking, browser behavior, and runtime console checks
remain unverified until registry access is available and installation succeeds.
