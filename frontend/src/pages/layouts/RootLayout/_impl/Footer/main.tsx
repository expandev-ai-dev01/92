/**
 * @component Footer
 * @summary Application footer with site information
 * @domain core
 * @type layout-component
 * @category layout
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-display font-bold text-gray-900 mb-4">Lene Cakes</h3>
            <p className="text-gray-600 text-sm">
              Bolos artesanais deliciosos para todas as ocasiões.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="/catalogo" className="hover:text-primary-600 transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="/sobre" className="hover:text-primary-600 transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="/contato" className="hover:text-primary-600 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: contato@lenecakes.com</li>
              <li>Telefone: (11) 99999-9999</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>&copy; {currentYear} Lene Cakes. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
