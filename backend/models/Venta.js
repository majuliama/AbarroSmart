const mongoose = require('mongoose');

const VentaSchema = new mongoose.Schema({

  productos: [

    {

      nombre: String,

      cantidad: Number,

      precio: Number,

      subtotal: Number

    }

  ],

  total: Number,

  fecha: {

    type: Date,

    default: Date.now

  }

});

module.exports =
mongoose.model(
  'Venta',
  VentaSchema
);