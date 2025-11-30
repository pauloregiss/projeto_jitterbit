const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// ==========================
// Conexão com MongoDB
// ==========================
mongoose
  .connect("mongodb://localhost:27017/pedidosDB")
  .then(() => console.log("Conectado ao MongoDB!"))
  .catch((err) => console.error("Erro ao conectar no Mongo:", err));

// ==========================
// Definir Schema do Pedido
// ==========================
const ItemSchema = new mongoose.Schema({
  productId: Number,
  quantity: Number,
  price: Number,
});

const OrderSchema = new mongoose.Schema({
  orderId: String,
  value: Number,
  creationDate: Date,
  items: [ItemSchema],
});

const Order = mongoose.model("Order", OrderSchema);

// ==========================
// Criar pedido (POST /order)
// ==========================
app.post("/order", async (req, res) => {
  try {
    const body = req.body;

    // ==========================
    // Transformação (Mapping)
    // ==========================
    const mappedOrder = {
      orderId: body.numeroPedido,
      value: body.valorTotal,
      creationDate: new Date(body.dataCriacao),
      items: body.items.map((item) => ({
        productId: parseInt(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem,
      })),
    };

    const order = new Order(mappedOrder);
    await order.save();

    res.status(201).json({
      mensagem: "Pedido salvo com sucesso!",
      pedido: mappedOrder,
    });
  } catch (err) {
    res.status(500).json({ erro: "Erro ao salvar pedido", detalhes: err });
  }
});

// ==========================
// Buscar pedido por ID (GET /order/:orderId)
// ==========================
app.get("/order/:orderId", async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const pedido = await Order.findOne({ orderId });

    if (!pedido) {
      return res.status(404).json({ erro: "Pedido não encontrado." });
    }

    res.json(pedido);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar pedido.", detalhes: err });
  }
});

// Servidor
app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});
