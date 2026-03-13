import React from 'react';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">COMPIA Editora</div>
        <nav className="nav">
          <a href="#catalog">Catálogo</a>
          <a href="#about">Sobre</a>
          <a href="#cart">Carrinho</a>
          <a href="#admin">Admin</a>
        </nav>
      </header>

      <main className="main">
        <section id="hero" className="hero">
          <div>
            <h1>E-commerce de IA da COMPIA</h1>
            <p>
              Livros físicos e digitais sobre Inteligência Artificial, Blockchain,
              Criptografia e Cibersegurança.
            </p>
          </div>
        </section>

        <section id="catalog" className="section">
          <h2>Catálogo de Produtos</h2>
          <p>
            Aqui será exibida a lista de livros, e-books e kits retornados pela API
            de <code>/api/products</code>.
          </p>
        </section>

        <section id="cart" className="section">
          <h2>Carrinho e Checkout</h2>
          <p>
            Área para revisão de itens, cálculo de frete/impostos e simulação de
            pagamento (API de <code>/api/cart</code> e <code>/api/orders</code>).
          </p>
        </section>

        <section id="admin" className="section">
          <h2>Painel Administrativo</h2>
          <p>
            Tela destinada à gestão de catálogo, pedidos e clientes, utilizando as
            APIs autenticadas de administração.
          </p>
        </section>

        <section id="about" className="section">
          <h2>Sobre a COMPIA</h2>
          <p>
            Editora focada em conteúdos de alta qualidade na área de Inteligência
            Artificial, conectando academia e mercado.
          </p>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} COMPIA Editora — Plataforma de E-commerce</span>
      </footer>
    </div>
  );
}

export default App;

