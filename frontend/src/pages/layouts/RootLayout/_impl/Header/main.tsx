import { Link } from 'react-router-dom';

/**
 * @component Header
 * @summary Application header with navigation
 * @domain core
 * @type layout-component
 * @category navigation
 */
export const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-display font-bold text-primary-600">Lene Cakes</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              Início
            </Link>
            <Link to="/catalogo" className="text-gray-700 hover:text-primary-600 transition-colors">
              Catálogo
            </Link>
            <Link to="/sobre" className="text-gray-700 hover:text-primary-600 transition-colors">
              Sobre
            </Link>
            <Link to="/contato" className="text-gray-700 hover:text-primary-600 transition-colors">
              Contato
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
