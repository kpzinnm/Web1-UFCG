## Web1-UFCG — Plataforma COMPIA
Desenvolver uma plataforma de e-commerce para a editora COMPIA, uma editora de materiais bibliográficos da área de Inteligência Artificial. Para a cadeira de Desenvolvimento Web 1, do curso de Ciências da Computação.

### Estrutura do projeto
- **frontend**: Aplicação React (Vite) responsável pela interface (catálogo, carrinho, checkout e painel administrativo).
- **backend**: API em Node.js/Express responsável por produtos, carrinho, pedidos, simulação de pagamento e frete.

### Tecnologias principais
- **Frontend**: React 18, Vite 4 (compatível com Node 16+), CSS básico responsivo.
- **Backend**: Node.js, Express, CORS, dotenv, morgan.

---

### Como rodar o backend
Requisitos:
- **Node.js** 16+ (recomendado 18+)
- **npm** 8+

Passos:
1. Entrar no diretório do backend:
   ```bash
   cd backend
   ```
2. Instalar dependências:
   ```bash
   npm install
   ```
3. Rodar em modo desenvolvimento (com `nodemon`):
   ```bash
   npm run dev
   ```
   O backend ficará disponível em `http://localhost:4000`.

### Como rodar o frontend
Requisitos:
- **Node.js** 16+ (recomendado 18+)
- **npm** 8+

Passos:
1. Entrar no diretório do frontend:
   ```bash
   cd frontend
   ```
2. Instalar dependências:
   ```bash
   npm install
   ```
3. Rodar o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acessar o endereço exibido no terminal (por padrão `http://localhost:5173`).

> O frontend está configurado para fazer proxy das chamadas que começam com `/api` para `http://localhost:4000`, portanto é importante deixar o backend rodando em paralelo.

---

### Desenho das principais APIs

Todas as rotas abaixo são prefixadas por `/api`.

- **Produtos**
  - **GET** `/api/products`  
    - **Descrição**: Lista catálogo de produtos (livros físicos, e-books, kits).  
    - **Resposta**:
      ```json
      {
        "data": [
          {
            "id": "p1",
            "title": "Introdução à Inteligência Artificial",
            "type": "fisico",
            "price": 149.9,
            "stock": 20,
            "categories": ["IA Aplicada"],
            "tags": ["iniciante", "fundamentos"],
            "format": "Livro físico"
          }
        ]
      }
      ```
  - **GET** `/api/products/:id`  
    - **Descrição**: Retorna detalhes de um produto específico.

- **Carrinho**
  - **GET** `/api/cart/:sessionId`  
    - **Descrição**: Obtém o carrinho associado a uma sessão (ex.: ID salvo em cookie/localStorage).  
  - **POST** `/api/cart/:sessionId/items`  
    - **Descrição**: Adiciona/atualiza um item no carrinho.  
    - **Body**:
      ```json
      {
        "productId": "p1",
        "quantity": 1
      }
      ```
  - **DELETE** `/api/cart/:sessionId/items/:productId`  
    - **Descrição**: Remove um item do carrinho.

- **Frete**
  - **POST** `/api/shipping/quote`  
    - **Descrição**: Simula valor de frete (ponto de partida para integração futura com Correios/transportadoras).  
    - **Body**:
      ```json
      {
        "postalCode": "58100-000",
        "subtotal": 250.0
      }
      ```
    - **Resposta (exemplo)**:
      ```json
      {
        "data": {
          "service": "Correios - PAC (simulado)",
          "shipping": 0,
          "etaDays": 7
        }
      }
      ```

- **Pedidos e Pagamentos**
  - **POST** `/api/orders`  
    - **Descrição**: Cria um pedido a partir de um carrinho e simula o início do fluxo de pagamento (cartão ou PIX).  
    - **Body (exemplo)**:
      ```json
      {
        "sessionId": "sessao-abc",
        "customer": {
          "name": "João da Silva",
          "email": "joao@example.com"
        },
        "payment": {
          "method": "pix"
        }
      }
      ```
    - **Resposta (exemplo)**:
      ```json
      {
        "data": {
          "orderId": "uuid-gerado",
          "status": "Pagamento pendente",
          "paymentSimulation": {
            "provider": "PIX (simulado)",
            "pixQrCode": "QR_CODE_BASE64_AQUI"
          }
        }
      }
      ```
  - **GET** `/api/orders/:orderId`  
    - **Descrição**: Retorna detalhes de um pedido (útil para área do cliente e painel admin).

- **Saúde do serviço**
  - **GET** `/api/health`  
    - **Descrição**: Verifica se o backend está no ar.

---

### Próximos passos sugeridos
- **Gestão de catálogo/admin**: criar telas protegidas no frontend para CRUD de produtos e clientes, conectando com novas rotas protegidas no backend.
- **Pagamentos reais**: integrar `/api/orders` com um gateway (PagSeguro, Mercado Pago, Stripe, PayPal), incluindo suporte real a PIX (QR Code e chave aleatória).
- **Distribuição de e-books**: ao confirmar pagamento, gerar links protegidos ou área restrita para download de arquivos digitais.
- **Autenticação e perfis**: implementar controle de acesso (admin/editor/vendedor) e registrar logs de atividade no backend.

