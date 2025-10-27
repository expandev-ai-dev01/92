import { Outlet } from 'react-router-dom';
import { Header } from './_impl/Header';
import { Footer } from './_impl/Footer';

/**
 * @layout RootLayout
 * @summary Main application layout with header and footer
 * @domain core
 * @type layout-component
 * @category layout
 *
 * @structure
 * - Header: Navigation and branding
 * - Main: Page content (Outlet)
 * - Footer: Site information and links
 */
export const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
