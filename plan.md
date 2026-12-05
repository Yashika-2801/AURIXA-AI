# AURIXA AI — Functional and Visual Repair Plan

## Project structure

The project is a dependency-free static application. `index.html` provides the shell/sidebar/metadata and links `app.js` and `styles.css`; `app.js` defines six workspaces, homepage rendering, hash routing, forms, local preview and validation; `styles.css` contains global responsive layout plus six independently themed workspace styles; `assets/synapse-mark.svg` is copied into the static build; `manus-routes.json` is the root route manifest; `README.md` and `TODO.md` describe the implementation. `app.config.ts` holds a separate platform logo URL. The configured build copies source files to `dist/`; project configuration confirms `server:false`, `database:false`, `publishing.auto_publish:false`, and runtime Preview serves the project root on port 3000.

## Implementation approach

Preserve the existing vanilla app, six module concepts, module IDs, hash navigation, browser-local PIXEL image preview, validation, and empty AI-output states. Repair sidebar and in-page navigation destinations, ensuring About can both scroll into view from the homepage and open at a working hash route without duplicating content. Test all six module cards and sidebar links on desktop and mobile. Keep each module's own color tokens, layout, and inputs distinct; improve page-wide color hierarchy and card/button contrast through global tokens and page-specific styles rather than homogenizing workspaces.

PIXEL keeps its user question required and image optional; validate image MIME/type and a bounded size before creating a preview, clear stale errors, and explain that frontend checks cannot determine semantic meaning reliably. The module remains disconnected and returns no generated analysis. Emotion Lens has a warm interactive local form with the specified heading, introduction and question, six selectable feelings, optional message/feeling description, validation, privacy handling, and empty result placeholders. Include requested reflection prompts without presenting them as an AI-generated finding. All forms state that no AI is connected and must not show fake loading or results.

No backend/auth/AI is currently configured; do not fabricate functionality, add service keys to browser code, or enable server/database features without authorization. Keep build configuration, project identity, and auto-publish state unchanged. Do not publish or replace the project.

## Design direction

Follow the user's requested premium futuristic, colorful-but-controlled AURIXA direction. Retain the existing dark, clear workspace shell while using saturated iris, ice-blue, amber, forest and rose accents, soft gradients, measured glows and clear contrast. About AURIXA remains a feature section with six visually distinct principle cards. Module-specific palettes remain distinct. Keep spacing and contrast legible, responsive at desktop/mobile, and respect reduced-motion settings. Do not add dependencies or decorative images for the account pages.

## Account interface scope

Add hash routes for Sign Up, Log In, My Profile, Account Settings and Log Out, with visible navigation from the homepage and shared account links. Reuse the current AURIXA shell and color system. Because the bound project remains static (`server:false`, `database:false`) and has no identity provider or session, credential forms must be explicitly preview-only, must not submit to a network endpoint, and must not persist data; clearly advise users not to enter real passwords. Profile details may be edited only as temporary in-page preview state, with no claim of saving. Settings remain temporary controls with explicit non-persistence. The Log Out destination must explain that no active session exists, not simulate sign-out. Do not alter or enable backend features, publish, or replace the existing project.
