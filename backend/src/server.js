import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { v4 as uuid } from 'uuid';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// In-memory mock data only for development
const categories = ['Arquitetura de Software Inteligente', 'IA Aplicada', 'Blockchain', 'Criptografia', 'Cibersegurança'];

const products = [
  {
    id: 'p1',
    title: 'Introdução à Inteligência Artificial',
    type: 'fisico',
    price: 149.9,
    stock: 20,
    categories: ['IA Aplicada'],
    tags: ['iniciante', 'fundamentos'],
    format: 'Livro físico'
  },
  {
    id: 'p2',
    title: 'Blockchain e Criptomoedas',
    type: 'ebook',
    price: 89.9,
    stock: 999,
    categories: ['Blockchain'],
    tags: ['cripto', 'segurança'],
    format: 'E-book (PDF)'
  }
];

const carts = new Map(); // key: sessionId, value: { items: [...] }
const orders = [];

// Products
app.get('/api/products', (req, res) => {
  res.json({ data: products });
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }
  res.json({ data: product });
});

// Cart
app.get('/api/cart/:sessionId', (req, res) => {
  const cart = carts.get(req.params.sessionId) || { items: [] };
  res.json({ data: cart });
});

app.post('/api/cart/:sessionId/items', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(400).json({ error: 'Produto inválido' });
  }
  const existing = carts.get(req.params.sessionId) || { items: [] };
  const idx = existing.items.findIndex(i => i.productId === productId);
  if (idx >= 0) {
    existing.items[idx].quantity += quantity;
  } else {
    existing.items.push({ productId, quantity });
  }
  carts.set(req.params.sessionId, existing);
  res.status(201).json({ data: existing });
});

app.delete('/api/cart/:sessionId/items/:productId', (req, res) => {
  const existing = carts.get(req.params.sessionId);
  if (!existing) return res.status(204).end();
  existing.items = existing.items.filter(i => i.productId !== req.params.productId);
  carts.set(req.params.sessionId, existing);
  res.status(200).json({ data: existing });
});

// Shipping simulation
app.post('/api/shipping/quote', (req, res) => {
  const { postalCode, subtotal } = req.body;
  if (!postalCode) {
    return res.status(400).json({ error: 'CEP obrigatório' });
  }
  const shipping = subtotal > 200 ? 0 : 19.9;
  res.json({
    data: {
      service: 'Correios - PAC (simulado)',
      shipping,
      etaDays: 7
    }
  });
});

// Orders & payments (simplified)
app.post('/api/orders', (req, res) => {
  const { sessionId, customer, payment } = req.body;
  const cart = carts.get(sessionId);
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ error: 'Carrinho vazio' });
  }

  const orderId = uuid();
  const order = {
    id: orderId,
    customer,
    payment,
    items: cart.items,
    status: 'Pagamento pendente',
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  // Aqui seria feita a integração real com gateway (PagSeguro, Mercado Pago, Stripe, etc.)
  res.status(201).json({
    data: {
      orderId,
      status: order.status,
      paymentSimulation: {
        provider: payment?.method === 'pix' ? 'PIX (simulado)' : 'Cartão (simulado)',
        pixQrCode: payment?.method === 'pix' ? 'QR_CODE_BASE64_AQUI' : null
      }
    }
  });
});

app.get('/api/orders/:orderId', (req, res) => {
  const order = orders.find(o => o.id === req.params.orderId);
  if (!order) {
    return res.status(404).json({ error: 'Pedido não encontrado' });
  }
  res.json({ data: order });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'compia-backend' });
});

app.listen(PORT, () => {
  console.log(`COMPIA backend rodando em http://localhost:${PORT}`);
});

