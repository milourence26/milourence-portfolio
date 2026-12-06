# Milourence Galendez — Portfolio

A responsive, single-page portfolio built with the Next.js App Router, React, JavaScript, and plain CSS.

## Run locally

Minimum Node.js version: 20.9. The project’s recommended Node.js 24 LTS version is recorded in `.nvmrc`.

1. Install dependencies with `npm ci`.
2. Start the development server with npm run dev.
3. Open http://localhost:3000.

## Update Node.js and dependencies

This project targets the Node.js 24 LTS line (`.nvmrc` records the current patch version). On Windows with nvm-windows, update and select it with:

```powershell
nvm install 24.22.1
nvm use 24.22.1
```

If Node.js is installed directly under `Program Files`, install the matching Windows MSI from the [official Node.js 24.22.1 LTS release](https://nodejs.org/en/blog/release/v24.22.1). Close and reopen PowerShell afterward, then check the selected version with `node --version`.

After changing Node.js, run `npm ci` to install exactly what the lockfile records. Use `npm run deps:check` to see available updates, `npm run deps:update` to apply updates allowed by the version ranges in `package.json`, and `npm run deps:audit` to check for reported vulnerabilities.

The site is built from the professional details in the resume. It does not include or link to the PDF, portrait, home address, phone number, birth details, or personal references. PDF files are ignored by Git to reduce the chance of accidentally adding the private resume to the project.

The contact link opens an email draft in the visitor's mail app; no contact form service or backend is configured.

## Add a profile photo

Save your portrait as public/myprofile.jpg. The circular profile photo loads this image; if the file is missing, it shows an initials placeholder.
