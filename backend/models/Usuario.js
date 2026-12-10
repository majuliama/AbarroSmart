const mongoose = require('mongoose');

const UsuarioSchema =
new mongoose.Schema({

  usuario: String,

  correo: String,

  contrasena: String

});

module.exports =
mongoose.model(
  'Usuario',
  UsuarioSchema
);