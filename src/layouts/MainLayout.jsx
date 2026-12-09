import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/layout/ScrollToTop';
import Seo from '../components/common/Seo';

// Navbar + Footer wrap every page; <Outlet /> is where the page renders.
// <Seo /> keeps the title, description, keywords and social tags in step with the route.
export default function MainLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <main className="min-h-[70vh]">
        <Outlet />
      </main>
      {/* keyed by route so the footer's fade-in replays on every page, like the prototype */}
      <Footer key={pathname} />
    </>
  );
}
