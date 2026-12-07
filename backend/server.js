const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Producto =
require('./models/Producto');

const Venta =
require('./models/Venta');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/AbarroSmart')
  .then(() => {
    console.log('MongoDB conectado');
  })
  .catch((error) => {
    console.log(error);
  });

app.get('/productos',
async (req, res) => {

  try {

    const productos =
    await Producto.find();

    res.json(productos);

  } catch(error) {

    res.status(500).json({
      mensaje:
      'Error al obtener productos'
    });

  }

});

app.post('/productos',
async (req, res) => {

  try {

    const producto =
    new Producto(req.body);

    await producto.save();

    res.status(201).json(producto);

  } catch(error) {

    res.status(500).json({
      mensaje:
      'Error al guardar producto'
    });

  }

});

app.delete('/productos/:id',
async (req, res) => {

  try {

    await Producto.findByIdAndDelete(
      req.params.id
    );

    res.json({
      mensaje:
      'Producto eliminado'
    });

  } catch(error) {

    res.status(500).json({
      mensaje:
      'Error al eliminar producto'
    });

  }

});

app.put('/productos/:id',
async (req, res) => {

  try {

    const producto =
    await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(producto);

  } catch(error) {

    res.status(500).json({
      mensaje:
      'Error al actualizar producto'
    });

  }

});

app.get('/inventario',
async (req, res) => {

  try {

    const inventario =
    await Producto.find();

    res.json(inventario);

  } catch(error) {

    res.status(500).json({
      mensaje:
      'Error al obtener inventario'
    });

  }

});

app.post('/ventas',
async (req, res) => {

  try {

    const {
      productos,
      total
    } = req.body;

    for(const item of productos){

      const productoDB =
      await Producto.findOne({
        nombre: item.nombre
      });

      if(productoDB){

        productoDB.stock -=
        item.cantidad;

        await productoDB.save();

      }

    }

    const venta =
    new Venta({

      productos,

      total

    });

    await venta.save();

    res.json(venta);

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error al registrar venta'
    });

  }

});

app.get('/reportes',
async (req, res) => {

  try {

    const productos =
    await Producto.find();

    const ventas =
    await Venta.find();

    const ingresos =
    ventas.reduce(
      (total, venta) =>
      total + venta.total,
      0
    );

    const bajoStock =
    productos.filter(
      (p) => p.stock <= 15
    ).length;

    res.json({

      totalVentas:
      ventas.length,

      ingresos,

      bajoStock,

      totalProductos:
      productos.length

    });

  } catch(error){

    res.status(500).json({
      mensaje:
      'Error al obtener reportes'
    });

  }

});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});