# St Martin School Website

React and Vite frontend with a Node.js API connected to the MySQL database `login-register` (managed locally through phpMyAdmin).

## Configure MySQL / phpMyAdmin

1. In phpMyAdmin, import [`database/login-register.sql`](database/login-register.sql). It creates the `login-register` database and the `portal_users`, `portal_sessions` and `nemis_records` tables. Existing tables with other names are not modified.
2. Copy `.env.example` to `.env` and set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` to match the MySQL server used by phpMyAdmin. The default settings target a local XAMPP-style MySQL server; hosting setups will have different credentials.
3. Install packages and run the site and API together:

```sh
npm install
npm run dev
```

Vite prints the website address (usually `http://localhost:5173`). The API listens on `http://127.0.0.1:3001` and Vite proxies `/api` to it. The API stops with an error if it cannot connect to MySQL or find the imported tables.

Registration creates an account in `portal_users`, and login verifies its salted password hash and sets an HttpOnly session cookie. A signed-in user can save and retrieve only their own NEMIS record. NEMIS fields are encrypted before they are written to `nemis_records`. Passwords are never stored in plain text. The NEMIS form does not upload identity document images.

The encryption key is generated locally at `data/.school-data-key` during development. Keep this key private and back it up separately from the database. The former SQLite file from development is not used by the MySQL API.

## Production deployment

Build the frontend with `npm run build` and run the API with `npm start`. Set `NODE_ENV=production`, database connection variables and `SCHOOL_DATA_KEY` through the deployment secret manager. Generate a key with:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"
```

Keep the key unchanged to decrypt existing NEMIS records. Put the API behind an HTTPS reverse proxy, route `/api` to port `3001`, and serve `dist` for the frontend. Do not expose the API port publicly. The school should review hosting security, backups, privacy, retention and student-data requirements before using real student records.

## Other commands

- `npm run dev:client` runs Vite only; run `npm run server` in another terminal for the API.
- `npm run build` builds the frontend.
- `npm run preview` previews the frontend build.
