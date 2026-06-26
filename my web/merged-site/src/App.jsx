import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import FleetAdminDashboard from './pages/FleetAdminDashboard.jsx';
import VibrantFleetDashboard from './pages/VibrantFleetDashboard.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import CollectionListing from './pages/CollectionListing.jsx';
import HomeLookbook from './pages/HomeLookbook.jsx';
import MyWishlist from './pages/MyWishlist.jsx';
import StitchDashboard from './pages/StitchDashboard.jsx';
import Community from './pages/Community.jsx';
import Insights from './pages/Insights.jsx';
import Settings from './pages/Settings.jsx';
import MainDashboard from './pages/MainDashboard.jsx';
import Automations from './pages/Automations.jsx';
import UsageHistory from './pages/UsageHistory.jsx';
import Discover from './pages/Discover.jsx';
import VerticalFeed from './pages/VerticalFeed.jsx';

const routes = [
  { path: '/', label: 'Home', element: <HomePage /> },
  { path: '/fleet', label: 'Fleet Dash', element: <FleetAdminDashboard /> },
  { path: '/vibrant-fleet', label: 'Vibrant Fleet', element: <VibrantFleetDashboard /> },
  { path: '/product', label: 'Product Detail', element: <ProductDetails /> },
  { path: '/collection', label: 'Collection', element: <CollectionListing /> },
  { path: '/lookbook', label: 'Lookbook', element: <HomeLookbook /> },
  { path: '/wishlist', label: 'Wishlist', element: <MyWishlist /> },
  { path: '/dashboard', label: 'Dashboard', element: <StitchDashboard /> },
  { path: '/community', label: 'Community', element: <Community /> },
  { path: '/insights', label: 'Insights', element: <Insights /> },
  { path: '/settings', label: 'Settings', element: <Settings /> },
  { path: '/main', label: 'Main Dash', element: <MainDashboard /> },
  { path: '/automations', label: 'Automations', element: <Automations /> },
  { path: '/usage', label: 'Usage History', element: <UsageHistory /> },
  { path: '/discover', label: 'Discover', element: <Discover /> },
  { path: '/vertical', label: 'Vertical Feed', element: <VerticalFeed /> },
];

function NotFound() {
  return (
    <div className="page-container">
      <h1>Page not found</h1>
      <p>The route you are looking for does not exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="app-sidebar">
          <div className="brand">
            <div className="brand-mark">S</div>
            <div>
              <h1>Stitch</h1>
              <p>Multi-site merge</p>
            </div>
          </div>
          <nav className="nav-list">
            {routes.map((route) => (
              <NavLink
                key={route.path}
                to={route.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-footer">
            <span>React + Vite</span>
            <span>Ready for Netlify</span>
          </div>
        </aside>

        <main className="app-main">
          <Routes>
            {routes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
