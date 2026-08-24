# Aldeia 037 — Storefront

Camada completa de e-commerce para a loja de moda masculina streetwear
da Aldeia, feita com **Next.js 15 (App Router)**, **Drizzle ORM** e
**zustand** para o carrinho. Substitui/estende a página inicial e o
`layout` originais com:

- Catálogo com **busca, filtros por categoria e ordenação** (`/busca`)
- **Página de produto** com galeria, seletor de tamanho e botão "Adicionar à sacola"
- **Sacola persistente** em `localStorage` (zustand `persist`)
- **Drawer** (carrinho rápido) + página `/carrinho`
- **Checkout em 4 passos** (endereço → frete → pagamento → revisão) com `Suspense` e acessibilidade (aria-current, radiogroup, labels, focus rings)
- **APIs**: `/api/health` (com Drizzle), `/api/products`, `/api/orders`, `/api/subscribe`
- **ISR** com `revalidate: 60` e tags (`products`, `products:featured`) — o cache é invalidado quando um pedido é criado
- **SEO**: `metadataBase`, `openGraph`, `canonical`, JSON-LD básico, `next/font` para evitar layout shift
- **A11y**: `aria-label`, `role="radiogroup"`, `aria-modal`, foco gerenciado no drawer, `motion-reduce`

## Como usar

1. Copie `src/` para a raiz do seu app Next.js (ou aponte `paths` em `tsconfig`).
2. Configure as variáveis de ambiente:

   ```env
   DATABASE_URL=postgresql://user:pass@host:5432/aldeia
   NEXT_PUBLIC_SITE_URL=https://aldeia037.com.br
   ```

3. Suba o schema:

   ```bash
   pnpm db:push
   pnpm db:seed
   ```

4. `pnpm dev` e abra `http://localhost:3000`.

## Estrutura

```
src/
├── app/                    # App Router
│   ├── api/{health,products,orders,subscribe}/route.ts
│   ├── busca/page.tsx
│   ├── carrinho/page.tsx
│   ├── checkout/{page,confirmacao/page}.tsx
│   ├── produto/[slug]/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/             # Hero, Marquee, ProductCard, FiltersBar…
├── db/                     # schema + cliente postgres-js
├── lib/products.ts         # getProducts / getFeatured / getBySlug / getRelated
├── store/cart.ts           # zustand + persist
└── types/product.ts        # tipos compartilhados + formatBRL
```

## Próximos passos sugeridos

- [ ] Integrar **Stripe** ou **Mercado Pago** (webhook → atualizar `orders.status`)
- [ ] Adicionar **autenticação** (Clerk/Auth.js) para checkout de cliente recorrente
- [ ] **Wishlist** + **compartilhar** produto (whatsapp)
- [ ] Painel admin (lista de pedidos, estoque, cupons)
- [ ] **E-mail transacional** (Resend + React Email) para confirmação
- [ ] Testes E2E (Playwright) cobrindo fluxo add-to-cart → checkout
