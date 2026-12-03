# SkyView Technology – backend (Node.js + MySQL)

API and content store for the React site in `../react-app`. It serves pages, blog posts,
images and site settings, runs the admin panel's API, and saves and emails form submissions.

## Setup

```bash
cp .env.example .env     # then fill in the database, admin and mail values
npm install
npm run setup-db         # creates the tables in the database named in .env
npm run seed             # loads the current site content, images and the admin user
npm start                # API on http://localhost:5000  (check: /api/health)
```

`npm run seed` only adds what is missing; `npm run seed -- --reset` overwrites pages, posts
and settings with the files in `seed/` (this loses edits made in the admin).

The API must be running for the website and the admin panel to work. To keep it running
after a reboot, use a process manager, e.g. `pm2 start src/server.js --name skyview-api`.

## Admin panel

`http://localhost/skyreact/react-app/dist/admin` (or `http://localhost:5173/admin` with the dev
server). Sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env` (used only when the admin is first
created), then change the password under **Admins & Password**.

| Section | What it manages |
| --- | --- |
| Pages | every page: visual editor (click text to edit, click images to replace), HTML, title & SEO; new pages |
| Blog Posts | articles, categories, images, related posts, publishing |
| Media Library | uploads (PNG, JPEG, GIF, WebP up to 10 MB), alt text, replace, delete (blocked while in use) |
| Contact & Footer, Menus, Locations, Testimonials, Consultation Form, Home Slider, Blog Settings | shared site content |
| Form Submissions | every form sent from the site, with email status; CSV export |
| Email | where form emails go and the SMTP account that sends them; test email |

## Sending email (Gmail)

Form emails go to `MAIL_TO`. To send through Gmail:

1. Turn on 2-Step Verification on the Google account that will send the mail.
2. Create an App Password: Google Account → Security → App passwords.
3. In Admin → Email (or in `.env`) set SMTP host `smtp.gmail.com`, port `465`, secure on,
   user = the Gmail address, password = the 16-character App Password. Save, then **Send test email**.

Values saved in Admin → Email override `.env`. Until SMTP is set up, submissions are still
saved and shown in Admin → Form Submissions with the status "Email not set up".

## Structure

```
src/server.js          Express app: /api (public), /api/admin (signed-in), /uploads (images)
src/routes/public.js   site settings, pages, blog posts, form submissions
src/routes/admin.js    login, users, pages, posts, media, settings, mail, submissions
src/mailer.js          SMTP sending and the submission email
src/content.js, util.js  helpers (dates, cards, slugs, image sizes, validation)
sql/schema.sql         tables: users, settings, pages, posts, media, submissions
seed/                  initial content (settings.json, pages.json, posts.json)
uploads/               images: images/ (from the original site), library/YYYY/MM/ (uploads)
```

Stored content uses `%UPLOADS%` for the uploads URL and `%BASE%` for the site's base path, so
it works under any domain or folder.

## Node version

This machine has Node 12, so dependencies are pinned to the last versions that run on it
(mysql2 3.18, nodemailer 9.1, multer 2.5, express-rate-limit 5, helmet 4). Newer releases of
mysql2 and nodemailer contain security fixes that need a newer Node; on Node 18+ upgrade them
with `npm install mysql2@latest nodemailer@latest`.

Back up the database and `uploads/` together: posts and pages refer to files in `uploads/`.
