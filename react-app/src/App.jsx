import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import innerPages from './pages/inner/index.js';
import CmsPage from './cms/CmsPage.jsx';
import { SiteProvider } from './cms/SiteContext.jsx';

/*
 * Page content comes from the backend (Admin → Pages). The pages bundled with the app
 * (Home and src/pages/inner) are only shown if the backend cannot be reached.
 */
const homeMeta = {
  title: 'SkyView Technology | Dependable IT, Delivered With Care',
  description:
    'Dependable managed IT, cybersecurity, and cloud services. SkyView Technology supports businesses in Chicago, Charlotte, Charleston, and nationwide.',
  bodyClass: 'site-consistency home-page',
  css: ['style.css', 'locations.css', 'about-us.css'],
};

// Loaded only when needed.
const BlogPostRoute = lazy(() => import('./pages/blog/BlogPostRoute.jsx'));
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

/** Pages created in the admin (any other address); "Page not found" if there is none. */
function CmsCatchAll() {
  const { pathname } = useLocation();
  return <CmsPage path={pathname.replace(/\/+$/, '') || '/'} />;
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={null}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route
        element={
          <SiteProvider>
            <Layout />
          </SiteProvider>
        }
      >
        <Route index element={<CmsPage path="/" fallbackMeta={homeMeta} Fallback={Home} />} />
        {innerPages.map((page) => (
          <Route key={page.path} path={page.path} element={<CmsPage path={page.path} fallbackMeta={page} Fallback={page.Component} />} />
        ))}
        <Route
          path="/blog/:slug"
          element={
            <Suspense fallback={null}>
              <BlogPostRoute />
            </Suspense>
          }
        />
        <Route path="*" element={<CmsCatchAll />} />
      </Route>
    </Routes>
  );
}
