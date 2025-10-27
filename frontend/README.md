# Lene Cakes - Frontend

Site para mostrar os bolos disponíveis e permitir que os clientes façam encomendas online.

## Tecnologias

- React 18.3.1
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 6.26.2
- TanStack Query 5.59.20
- React Hook Form 7.53.1
- Zod 3.23.8

## Estrutura do Projeto

```
src/
├── app/                    # Configuração da aplicação
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Componente raiz
│   ├── providers.tsx      # Providers globais
│   └── router.tsx         # Configuração de rotas
├── pages/                 # Páginas da aplicação
│   ├── layouts/          # Layouts compartilhados
│   ├── Home/             # Página inicial
│   └── NotFound/         # Página 404
├── core/                  # Componentes e utilitários compartilhados
│   ├── components/       # Componentes UI reutilizáveis
│   ├── lib/              # Configurações de bibliotecas
│   ├── utils/            # Funções utilitárias
│   ├── constants/        # Constantes da aplicação
│   └── types/            # Tipos TypeScript globais
├── domain/               # Domínios de negócio (a serem implementados)
└── assets/               # Recursos estáticos
    └── styles/           # Estilos globais
```

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:4000
VITE_API_VERSION=v1
VITE_API_TIMEOUT=30000
```

## Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Funcionalidades

### Implementadas
- ✅ Estrutura base da aplicação
- ✅ Configuração de roteamento
- ✅ Layout principal com header e footer
- ✅ Página inicial
- ✅ Componentes UI base (Button, Input, Card, LoadingSpinner)
- ✅ Configuração de API client
- ✅ Utilitários de formatação e validação

### A Implementar
- [ ] Catálogo de bolos
- [ ] Sistema de autenticação
- [ ] Cadastro de clientes
- [ ] Carrinho de compras
- [ ] Sistema de pedidos
- [ ] Integração de pagamento
- [ ] Sistema de notificações
- [ ] Painel administrativo

## Padrões de Código

- Componentes em PascalCase
- Hooks em camelCase com prefixo 'use'
- Arquivos de tipos em snake_case
- Sempre usar TypeScript
- Documentação JSDoc obrigatória
- Imports organizados por categoria

## Contribuição

Este é um projeto privado. Para contribuir, entre em contato com a equipe de desenvolvimento.