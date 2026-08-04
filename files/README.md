# TANGEDCO Smart Bill Calculator

Local development:
1. Install
   npm install

2. Dev
   npm run dev
   Open http://localhost:3000

3. Build
   npm run build
   npm start (or allow Render to start)

Testing:
- npm run test

Render.com deployment (simple steps):
1. Create a new Web Service on Render.
2. Connect your repo (GitHub/GitLab).
3. Build Command: npm ci && npm run build
4. Start Command: npm run start
5. Environment:
   - PORT (optional) — Render provides $PORT automatically; the start script uses $PORT.
6. Instance: choose plan and region.
7. Deploy — Render will run the build then start.

Important notes for Render:
- Next.js appDir is supported. Render will detect a Node web service.
- Use the default branch for continuous deploys; update build/start commands if you customize.
- If you expect large static assets, consider using Render object storage or a CDN.

Updating tariff slabs:
- Edit /data/tariffs.json and push to repo. The server calculation imports the JSON on server-side; deployment will pick up new values automatically.
