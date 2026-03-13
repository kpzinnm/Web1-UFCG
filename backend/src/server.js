import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Configuração de conexão com o PostgreSQL usando as variáveis do docker-compose
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "compia_user",
  password: process.env.DB_PASSWORD || "compia_password",
  database: process.env.DB_NAME || "compia_db",
});

// Rota para testar a conexão e retornar os produtos cadastrados no init.sql
app.get("/api/produtos", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.title, p.price, p.format, c.name as category 
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `);

    res.json({
      status: "Sucesso",
      message: "Conexão com Banco de Dados estabelecida!",
      data: result.rows,
    });
  } catch (error) {
    console.error("Erro no banco:", error);
    res.status(500).json({ status: "Erro", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor da COMPIA rodando na porta ${PORT}`);
});
