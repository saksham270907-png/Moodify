# MOODIFY — updated project

## What changed
1. Login form: trims input, checks email format and requires at least 6 password characters.
   Note: this remains a demo login. It does not verify credentials against a backend.
2. Song actions: each song has a visible play/search button that opens a YouTube search for the track.
3. Selected-track panel: shows the selected song and offers an "Open on YouTube" link.
   Note: this is not an embedded audio player; actual in-page playback requires licensed audio files or a music service/API.
4. Existing mood/language song lists are preserved and the selected language is highlighted.
5. Added hover/focus states, selected-song styling, log-out button, and smoother interactions.
6. Added mobile/responsive adjustments and reduced-motion accessibility handling.

## Run locally
1. Extract this ZIP.
2. Open a terminal inside the extracted `MOODIFY-React` folder.
3. Run `npm install` (do not copy `node_modules` from another operating system).
4. Run `npm run dev`.
5. Open the localhost URL shown in the terminal.

## Important
- Demo login stores `moodifyLoggedIn` in localStorage. It is not secure authentication.
- If the browser was already logged in before replacing files, use the new **Log out** button to test the login screen.
