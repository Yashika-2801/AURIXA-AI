# AURIXA AI — Intelligence Without Limits

A no-framework, static frontend built with HTML, CSS, and vanilla JavaScript. AURIXA AI brings six focused workspaces together: WHAT IF? (future scenarios), PIXEL (local image preview), MINDMATE (study formats), GREENMIND (sustainability reflection), EMOTION LENS (supportive language reflection), and FUTURE CV (career discovery).

This is a frontend-only preview. It has no authentication, persistent profiles, AI services, storage, or backend. No submitted text is sent or saved by the current application, and module outputs remain empty until real services are connected.

## Run locally

Open `index.html` in a modern browser or serve the project directory with a static web server:

```sh
python3 -m http.server 3000
```

Then visit `http://localhost:3000`. There are no dependencies or install/build step needed for local preview.

## Structure

- `index.html` — AURIXA page shell, navigation, metadata, CSS and JS references.
- `styles.css` — responsive visual system, brand components, and distinct module themes.
- `app.js` — module definitions, hash-based navigation, workspace layouts, local validation and honest disconnected-state messages.
- `assets/synapse-mark.svg` — AURIXA orbital-A brand mark; retained path for the existing static build configuration.
- `manus-routes.json` — Preview route manifest.
- `plan.md` and `TODO.md` — implementation approach and delivery status.

## Account interface

The frontend includes separate Sign Up (`#/signup`), Log In (`#/login`), My Profile (`#/profile`), Account Settings (`#/settings`), and Log Out (`#/logout`) interface routes. Forms are preview-only: submitting credentials is blocked with an explanatory notice, and no password or account data is transmitted or persisted. Profile edits and settings are temporary in-page previews and are discarded when you leave the route. Log Out explains that there is no active session to end; it does not simulate authentication or logout.

Real accounts are not configured. Registration and login require an authorized secure server-side authentication provider, session handling, email verification and password recovery, authorization checks, persistent profile storage, and session revocation on logout. Do not store passwords in the browser or put secrets in frontend code.

## Future integrations

A future connected deployment can use server-side functions for AI and authentication and a secure database or provider for profiles. Keep API keys and service credentials server-side; do not make client-side requests with private keys. No such integrations are configured here.
