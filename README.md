# DT Digital

A lightweight, responsive static website for DT Digital — Ideas into digital reality.

## Stack
- HTML, CSS and vanilla JavaScript
- No backend, database, build step or framework
- Project and resource listings are maintained in `script.js`
- SVG brand mark in `assets/dt-mark.svg`

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Before publishing
1. Open `script.js` and set `CONTACT_EMAIL` to the inbox that should receive enquiries. The form uses the visitor's email application via `mailto:`; it does not store or send submissions itself.
2. Review project links and descriptions in the `projects` and `products` arrays in `script.js`.
3. Connect this repository to Vercel and deploy the `main` branch as a static site. No build command or output directory is required.
4. Add `dipeshtimilsina.com.np` in Vercel project Domains and configure the DNS records Vercel provides at your DNS host.

## Updating content
Edit the arrays near the top of `script.js` to add products, projects or resource links. Commit and push to `main`; Vercel will redeploy automatically once connected.

## Brand
**DT DIGITAL**  
**Ideas into digital reality.**
