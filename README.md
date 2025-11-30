# 📦 API de Pedidos — Node.js + Express + MongoDB

Esta é uma API simples para **gerenciamento de pedidos**, desenvolvida com **Node.js**, **Express** e **MongoDB**.
A API permite:

* Criar pedidos
* Consultar pedidos
* Realizar transformação (mapping) dos dados recebidos antes de salvar no banco

---

## 🚀 Tecnologias utilizadas

* **Node.js**
* **Express**
* **MongoDB** (com Mongoose)
* **JavaScript**

---

## 📁 Estrutura do projeto

```
project/
│── server.js
│── package.json
└── README.md
```

---

## 🔧 Instalação e configuração

### 1️⃣ Clonar o repositório

```
git clone https://github.com/seu-repo/api-pedidos.git
cd api-pedidos
```

### 2️⃣ Instalar dependências

```
npm install
```

### 3️⃣ Certificar-se que o MongoDB está rodando

* Localmente:

  ```
  mongodb://localhost:27017
  ```

### 4️⃣ Iniciar o servidor

```
node server.js
```

O servidor será iniciado em:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 📌 Endpoints

---

### 📍 **Criar Pedido**

**POST** `/order`

Recebe o JSON abaixo:

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

### 🔄 Transformação dos dados (Mapping)

A API converte o JSON recebido para:

```json
{
  "orderId": "v10089015vdb-01",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```

### 🟦 Exemplo de requisição (cURL)

```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
"numeroPedido": "v10089015vdb-01",
"valorTotal": 10000,
"dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
"items": [
{
"idItem": "2434",
"quantidadeItem": 1,
"valorItem": 1000
}
]
}'
```

---

### 📍 **Consultar pedido pelo ID**

**GET** `/order/:orderId`

Exemplo:

```
http://localhost:3000/order/v10089015vdb-01
```

---

## 🗄 Banco de Dados

A API salva os pedidos no banco **MongoDB**, no database:

```
pedidosDB
```

Coleção:

```
orders
```

---

## ✔ Status do projeto

🟢 **Concluído** – APIs de criação e consulta funcionando.
🔵 Pode ser expandido com:

* Atualização de pedido (PUT)
* Exclusão (DELETE)
* Logs
* Docker
* Testes automatizados

---

## 🧑‍💻 Autor

Desenvolvido para fins de aprendizagem e demonstração de integração com MongoDB e Node.js.

Sinta-se à vontade para modificar e evoluir! 🚀
