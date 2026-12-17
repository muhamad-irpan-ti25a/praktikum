const express = require('express');
const logging = require('./middleware/logging');
const validasiProduk = require('./middleware/validasiProduk');
const auth = require('./middleware/auth');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logging);

// Data sementara (hilang saat server di-restart)
let produk = [
  { id: 1, nama_produk: "Keyboard", jml_stock: 10, harga: 150000 },
  { id: 2, nama_produk: "Mouse", jml_stock: 25, harga: 75000 }
];
let nextId = 3;

app.get('/produk', (req, res) => {
  res.json(produk);
});

app.get('/produk/:id', (req, res) => {
  const item = produk.find(p => p.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: "Produk tidak ditemukan" });
  res.json(item);
});

app.post('/produk', validasiProduk, (req, res) => {
  const { nama_produk, jml_stock, harga } = req.body;
  const baru = { id: nextId++, nama_produk, jml_stock: jml_stock || 0, harga };
  produk.push(baru);
  res.status(201).json({ message: "Produk berhasil ditambahkan", data: baru });
});

app.delete('/produk/:id', auth, (req, res) => {
  const id = Number(req.params.id);
  const index = produk.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Produk tidak ditemukan" });
  const [dihapus] = produk.splice(index, 1);
  res.json({ message: "Produk berhasil dihapus", data: dihapus });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
