# ZORAWAR AI — iPhone-friendly starter

A small installable web app with AI chat, spoken replies, and browser speech recognition where supported.

## What you need
- An account with a Node.js hosting/development provider (for example Replit).
- An OpenAI API key and API billing/usage access.
- Safari on iPhone to open the deployed app and add it to Home Screen.

## Deploy from an iPhone using Replit
1. Open https://replit.com in Safari and sign in.
2. Create a Node.js project.
3. Upload the contents of this ZIP into the project, preserving the `public` folder.
4. In the project's Secrets / Environment Variables, add:
   - `OPENAI_API_KEY` = your secret API key
   - Optional: `OPENAI_MODEL` = a model available to your API account (default: `gpt-4.1-mini`)
5. Run the project. The start command is `npm start`.
6. Use Replit's deployment/publish flow to publish the web app.
7. Open the published HTTPS URL in Safari.
8. Tap Share → Add to Home Screen → Add.

## Security
- Never put your API key in `public/index.html`, `manifest.json`, or any browser-side code.
- Keep the key only in the host's server-side Secrets.
- Do not share the key in chat or screenshots.
- API usage may incur separate charges; configure spending limits/alerts in your API account.

## Current capabilities and limitations
- Text chat via the OpenAI Responses API.
- Spoken answers via the browser's speech synthesis.
- Speech-to-text where the browser exposes the Web Speech API. If unavailable, use the iPhone keyboard microphone.
- The app does not yet place calls, send messages, create iOS alarms, or control other apps. Those require explicit iOS Shortcuts/user permission or additional integrations.
- Offline caching covers the app shell only; AI chat requires internet.

## Troubleshooting
- `AI key is not configured`: add `OPENAI_API_KEY` to server-side Secrets and restart.
- `model_not_found`: set `OPENAI_MODEL` to a model available to your API account.
- Microphone unavailable: use Safari over HTTPS, allow microphone access if prompted, or use keyboard dictation.
- API errors: check API billing, project access, key validity, and provider logs.
