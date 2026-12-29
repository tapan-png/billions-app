# billions-app
The new billions app

- `index.html` is the old app and opens by default.
- `new/` is the new app.
- The control panel in each has an Old / New switch. In the old app it comes from `version-switch.js`, loaded by one line before `</body>` in `index.html`. Keep that line when `index.html` is regenerated.
