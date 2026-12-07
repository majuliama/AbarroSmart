const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  stock: Number,
  fechaCaducidad: String
});

module.exports = mongoose.model(
  'Producto',
  ProductoSchema
);