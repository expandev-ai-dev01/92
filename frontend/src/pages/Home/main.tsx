/**
 * @page HomePage
 * @summary Landing page showcasing featured cakes and call-to-action
 * @domain public
 * @type landing-page
 * @category public
 *
 * @routing
 * - Path: /
 * - Params: none
 * - Query: none
 * - Guards: none
 */
export const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-16">
        <h1 className="text-5xl font-display font-bold text-gray-900 mb-4">
          Bem-vindo à Lene Cakes
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Bolos artesanais feitos com amor e ingredientes selecionados para tornar seus momentos
          especiais ainda mais doces.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎂</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Variedade de Sabores</h3>
          <p className="text-gray-600">
            Explore nosso catálogo com diversos sabores e opções para todos os gostos.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📦</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Encomendas Online</h3>
          <p className="text-gray-600">
            Faça seu pedido de forma rápida e segura através do nosso site.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚚</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Entrega ou Retirada</h3>
          <p className="text-gray-600">Escolha entre entrega no endereço ou retirada na loja.</p>
        </div>
      </section>

      <section className="text-center">
        <a
          href="/catalogo"
          className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
        >
          Ver Catálogo de Bolos
        </a>
      </section>
    </div>
  );
};

export default HomePage;
