import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import { businessServices } from '../data/businessServices';

import Home from '../pages/Home';
import About from '../pages/About';
import Founder from '../pages/Founder';
import Solution from '../pages/Solution';
import Contact from '../pages/Contact';
import Career from '../pages/Career';
import Blog from '../pages/Blog';
import Privacy from '../pages/Privacy';
import Terms from '../pages/Terms';
import SolarProjects from '../pages/SolarProjects';
import WindProjects from '../pages/WindProjects';
import BusinessIndex from '../pages/business/BusinessIndex';
import BusinessDetail from '../pages/business/BusinessDetail';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* ---- Required by the TL task (16 routes) ---- */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solution" element={<Solution />} />
        <Route path="/business" element={<BusinessIndex />} />
        {businessServices.map((s) => (
          <Route key={s.slug} path={`/business/${s.slug}`} element={<BusinessDetail />} />
        ))}
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* ---- In the prototype, waiting for TL confirmation ---- */}
        <Route path="/founder" element={<Founder />} />
        <Route path="/career" element={<Career />} />
        <Route path="/solar-projects" element={<SolarProjects />} />
        <Route path="/wind-projects" element={<WindProjects />} />

        {/* ---- 404 (must stay last) ---- */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
