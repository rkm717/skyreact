# SkyView Technology – React site

React 18 + Vite 2 version of the static site in `../html` (home page plus all 26 inner
pages). The original files in `../html` are untouched.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve dist/ on http://localhost:4173
```

Vite 2 is used because this machine has Node 12. On Node 18+ you can upgrade to
current Vite (`vite@5`, `@vitejs/plugin-react@4`) without code changes.

## Deploying

`dist/` is a static site. Routing uses real URLs (`/about-us`, `/cybersecurity`, …),
so the server must send unknown paths to `index.html`; `public/.htaccess` does this
on Apache. When serving from a sub-folder, build with its path:

```bash
BASE_PATH=/skyreact/react-app/dist/ npm run build   # -> http://localhost/skyreact/react-app/dist/
```

## Structure

```
src/
  main.jsx, App.jsx              entry + routes
  components/layout/             Header, Footer, UsaMap, Layout (shared on every page)
                                 PageShell (per-page stylesheets, <body> class, title)
                                 InnerPage (lazy-loads a page + its behaviours)
  components/home/               home-page sections; ConsultationSection and
                                 TestimonialsSection are reused on the inner pages
  components/common/             Icon, Lines, DetailDialog
  pages/Home.jsx                 home page
  pages/inner/*.jsx              the 26 inner pages (one component each)
  pages/inner/index.js           inner-page routes: path, title, description, body class, stylesheets
  pages/blog/BlogPostPage.jsx    blog article layout (from html/blog/blog-detail.html)
  pages/blog/BlogPostRoute.jsx   /blog/:slug – loads the post from the API
  cms/                           backend connection: api.js (API address), SiteContext (site settings),
                                 CmsPage (pages from the database), BlogListing, forms (form sending)
  admin/                         the admin panel at /admin (screens/, visual editor, media picker)
  pages/ComingSoon.jsx           unknown URLs ("Page not found")
  hooks/usePageStyles.js         loads each page's stylesheets from public/css in the original order
  hooks/usePageBehaviors.js      FAQ accordions, review tabs, sliders, blog filter/search, forms
  data/                          navigation, locations, contact info, home content
public/
  css/                           the site's stylesheets (+ responsive.css, loaded last on every page)
  assets/images, assets/fonts    images and fonts; assets/images/webp = compressed copies
```

### Content comes from the backend

All page content, blog posts, images, menus, contact details and form email settings are
managed in the admin panel (`/admin`) and stored in MySQL by the Node.js API in `../backend`
(see `../backend/README.md`). The site calls the API at `http://<same host>:5000`; set
`VITE_API_URL` at build time to use another address.

If the API cannot be reached, the pages bundled in `src/pages/` are shown instead (blog
articles need the API). The bundled pages and `src/data/` are only this fallback and the
defaults: changes made there do not reach the live site while the backend is running.

Forms post to the API, which saves each submission (Admin → Form Submissions) and emails it.

### Editing in code

- **Styles:** the page's file in `public/css/`. Cross-page fixes go in `public/css/responsive.css`.
- **Header/footer layout and interactive sections** (React components) are in `src/components/`.
- **Admin panel:** `src/admin/`, styled by `public/css/admin.css`.
