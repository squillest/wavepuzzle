# Wavepuzzle

A small, non-commercial, browser-based party game inspired by the Wavelength-style clue-and-guess format. It is a single static HTML app with Firebase Realtime Database multiplayer and a local hot-seat mode.

## Files

- `index.html` — UI, game rules engine, hot-seat mode, Firebase multiplayer client
- `firebase-config.js` — paste your Firebase web app config here
- `database.rules.json` — Realtime Database security rules
- `firebase.json` — Firebase Hosting and database rules deployment config

## Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/.
2. In **Build → Authentication → Sign-in method**, enable **Anonymous**.
3. In **Build → Realtime Database**, create a database. Choose the region you want and start in locked/production mode.
4. In **Project settings → General → Your apps**, register a Web app if you have not already.
5. Copy the web app config into `firebase-config.js`, replacing all `YOUR_...` placeholders. Make sure `databaseURL` matches the Realtime Database URL shown in the console.
6. From this folder, install/use the Firebase CLI and log in:
   ```sh
   npm install -g firebase-tools
   firebase login
   firebase use --add
   ```
   Select your Firebase project.
7. Publish the database rules and deploy Hosting:
   ```sh
   firebase deploy --only database
   firebase deploy --only hosting
   ```
   Or deploy both with `firebase deploy`.

## Testing

- Open `index.html` directly or deploy it. Hot-seat mode works without Firebase.
- For multiplayer, use the deployed URL in two separate browsers/devices. Create a room in one, then join with its five-letter code in the other.
- Start with a **new room code** after changing the database schema or rules. Old rooms may contain stale state.
- Refresh a joined browser to test auto-rejoin. Use **Leave room** to remove your player entry and clear the saved room on that browser.
- Clear the browser's local storage only if you need to discard a stale auto-rejoin pointer.

## Game flow

1. Psychic secretly chooses the target position between two extremes.
2. Psychic gives a one-word clue.
3. Psychic's team chooses a dial position.
4. Other team guesses whether the target is left or right of the dial.
5. Psychic reveals and the app scores the round. First team to the configured score wins.

Teams are assigned by alternating player seats. The Psychic rotates between teams each round. The app supports 2–12 players and defaults to 10 points to win. In a 2-player game, the Psychic also places their team's dial because there is no second teammate.

## Important implementation notes

- Shared game state is stored as one JSON string at `games/CODE/state`; it carries integer version `v`.
- State mutations use Realtime Database transactions and compare the current version with the client's version before applying an action. A version conflict reloads the latest snapshot and asks the player to retry.
- `applyAction(state, action)` is a pure state transition function. The active Psychic seat and the local user's seat are derived separately; the local seat is looked up from `state.uids` on each render.
- Only the host changes room status. Players can write only their own lobby player record. State writes are limited to joined players while the room is playing.
- The client keeps local-only UI state (inputs, popups, connection status) outside the serialized game state. The Psychic's target is held only in that Psychic browser's local storage until reveal, then written into the shared state. If the Psychic changes devices or clears browser storage mid-round, the round cannot be revealed and should be restarted.

## Limitations / not tested

- No real multi-device Firebase session was run from this generated folder. You must test Anonymous Auth, the database URL, published rules, create/join, refresh auto-rejoin, and leave in your own Firebase project.
- Firebase rules are syntax-checked as JSON here, but not emulator-tested. The initial room creation is an atomic write at the room node; subsequent player and status writes are governed by child rules.
- The visual layout and hot-seat mode have not been manually tested across browsers or mobile devices.
- This is a lightweight adaptation, not an official Wavelength product. It uses original UI and a small built-in set of example extreme pairs; add your own word pairs as desired.
