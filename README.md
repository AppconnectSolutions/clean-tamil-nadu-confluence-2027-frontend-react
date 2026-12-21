# Clean Tamil Nadu Confluence 2027 — React

A React + Vite rebuild with React Router (hash routing), page components, React state, and dedicated registration services. Original visual assets and stylesheet are retained.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the URL printed by Vite.
5. Run `npm run build` before deployment.

## Notes
- Registrations remain in the current browser's localStorage, matching the original site's local-only behaviour. Admin and check-in therefore do not share records across devices.
- EmailJS uses the existing service/template/public-key values from the supplied site. Verify the EmailJS template variable names and test delivery before launch.
- QR codes are generated as data URLs by the `qrcode` package and passed to EmailJS as `qr_code_url` and `qr_attachment`; confirm the EmailJS template is configured to display/attach this field.
- The legacy demo admin login is client-side only (`admin` / `CTNC-Admin-Demo-2027`) and is not secure. Do not use it for real participant data or public production access. A server-side authenticated admin and shared database are required for that.
- This project does not copy the original `.git` history or `node_modules`.
