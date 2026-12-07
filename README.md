# AURIXA AI — Hackathon-ready source

AURIXA AI is a static HTML/CSS/JavaScript site with six workspaces. Gemini requests run through Netlify Functions; the API key must remain in Netlify environment variables and is never placed in browser code.

## Gemini endpoints

- `/.netlify/functions/what-if` preserves WHAT IF?'s server-sent-event streaming implementation.
- `/.netlify/functions/aurixa-ai` serves PIXEL (image + question), MINDMATE, GREENMIND, EMOTION LENS, and FUTURE CV. PIXEL validates MIME type, file signature, base64, and the 4 MB image limit before forwarding the image to Gemini.

The functions read `GEMINI_API_KEY` from the Netlify runtime environment. `GEMINI_MODEL` is an optional server-side override; the default is `gemini-4-hydrogen`. Submitted content is sent to Gemini for processing and is not stored by this frontend. Users should avoid sensitive information and identifying images. Account/profile screens remain previews; authentication and profile persistence are not configured.

## Run the regression tests

Requires Node.js 18 or later. From the project root:

```sh
node --test tests/aurixa-ai.test.mjs tests/test-stream.mjs
```

The tests use mocked provider responses; they verify validation, server-side secret use, safe error handling, image analysis payloads, and WHAT IF? streaming behavior. They do not make billable Gemini requests.

## Netlify setup and publishing

`netlify.toml` sets the site publish directory to `.` and the functions directory to `netlify/functions`.

1. Put these files at the root of the existing `Yashika-2801/AURIXA-AI` repository, preserving the `netlify/functions/` and `assets/cursors/` folders.
2. Keep `GEMINI_API_KEY` configured in Netlify's site environment variables for the deploy context being tested. Do not add it to the repository, frontend, or a `.env` file.
3. Push to a non-production branch and open a pull request to obtain a Netlify Deploy Preview. Confirm the two function routes in the preview and run the regression tests above.
4. Production remains unchanged until an authorized person merges the tested change into the branch configured as Netlify's production branch. Netlify then deploys that commit automatically.

For local static UI preview, run `python3 -m http.server 3000` from the project root. Netlify Functions require Netlify's local runtime or a Netlify deploy preview; a basic static server cannot execute them.
