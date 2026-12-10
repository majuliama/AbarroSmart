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

app.get('/productoMasVendido',
async (req, res) => {

  try {

    const ventas =
    await Venta.find();

    const contador = {};

    ventas.forEach((venta) => {

      venta.productos.forEach((producto) => {

        contador[producto.nombre] =
        (contador[producto.nombre] || 0)
        + producto.cantidad;

      });

    });

    let nombre =
    'Sin datos';

    let cantidad = 0;

    for (const producto in contador) {

      if (
        contador[producto] >
        cantidad
      ) {

        nombre =
        producto;

        cantidad =
        contador[producto];

      }

    }

    let totalUnidades = 0;

for (const producto in contador) {

  totalUnidades +=
  contador[producto];

}

const porcentaje =
(
  cantidad *
  100
) / totalUnidades;

res.json({

  producto: nombre,

  cantidad,

  porcentaje:
  porcentaje.toFixed(2)

});

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

app.get('/bajoStock',
async (req, res) => {

  try {

    const productos =
    await Producto.find({
      stock: { $lte: 15 }
    });

    res.json(productos);

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error al obtener bajo stock'
    });

  }

});

app.get('/ganancia',
async (req, res) => {

  try {

    const ventas =
    await Venta.find();

    const ventasTotales =
    ventas.reduce(
      (total, venta) =>
      total + venta.total,
      0
    );

    const costoTotal =
    ventasTotales * 0.70;

    const ganancia =
    ventasTotales - costoTotal;

    const margen =
    (ganancia * 100)
    / ventasTotales;

    res.json({

      ventasTotales,

      costoTotal:
      costoTotal.toFixed(2),

      ganancia:
      ganancia.toFixed(2),

      margen:
      margen.toFixed(2)

    });

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

app.get('/ventasDiarias',
async (req, res) => {

  try {

    const ventas =
    await Venta.find();

    const hoy =
    new Date()
    .toLocaleDateString();

    const ventasHoy =
    ventas.filter((venta) => {

      const fechaVenta =
      new Date(venta.fecha)
      .toLocaleDateString();

      return fechaVenta === hoy;

    });

    const totalDia =
    ventasHoy.reduce(

      (total, venta) =>

      total + venta.total,

      0

    );

    res.json({

      cantidadVentas: ventasHoy.length,
      totalDia,
      ventas: ventasHoy

    });

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

app.get('/ventasSemanales',
async (req, res) => {

  try {

    const ventas =
    await Venta.find();

    const hoy =
    new Date();

    const hace7Dias =
    new Date();

    hace7Dias.setDate(
      hoy.getDate() - 7
    );

    const ventasSemana =
    ventas.filter((venta) => {

      const fechaVenta =
      new Date(venta.fecha);

      return (
        fechaVenta >= hace7Dias
      );

    });

    const totalSemana =
    ventasSemana.reduce(

      (total, venta) =>

      total + venta.total,

      0

    );

    res.json({

      cantidadVentas:
      ventasSemana.length,

      totalSemana,

      ventas:
      ventasSemana

    });

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

const Usuario =
require('./models/Usuario');

app.post('/login',
async (req, res) => {

  try {

    const {
      usuario,
      contrasena
    } = req.body;

    const usuarioDB =
    await Usuario.findOne({
      usuario
    });

    if(!usuarioDB){

      return res.status(401)
      .json({
        mensaje:
        'Usuario no encontrado'
      });

    }

    if(
      usuarioDB.contrasena !==
      contrasena
    ){

      return res.status(401)
      .json({
        mensaje:
        'Contraseña incorrecta'
      });

    }

    res.json({
      mensaje:
      'Login correcto'
    });

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

app.put('/recuperarContrasena',
async (req, res) => {

  try {

    const {
      usuario,
      contrasena
    } = req.body;

    const usuarioDB =
    await Usuario.findOne({
      usuario
    });

    if(!usuarioDB){

      return res.status(404)
      .json({
        mensaje:
        'Usuario no encontrado'
      });

    }

    usuarioDB.contrasena =
    contrasena;

    await usuarioDB.save();

    res.json({
      mensaje:
      'Contraseña actualizada'
    });

  }

  catch(error){

    res.status(500).json({
      mensaje:
      'Error'
    });

  }

});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});