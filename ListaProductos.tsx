import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

import { Feather } from '@expo/vector-icons';

export default function ListaProductos({ navigation }: any) {
const [productos, setProductos] = useState<any[]>([]);
const [busqueda,setBusqueda] =useState('');

useEffect(() => {


  fetch('http://192.168.1.69:3000/productos')
    .then((response) => response.json())
    .then((data) => {
      setProductos(data);
    })
    .catch((error) => {
      console.log(error);
    });

}, []);

const eliminarProducto =
async (id: string) => {

  try {

    await fetch(
      `http://192.168.1.69:3000/productos/${id}`,
      {
        method: 'DELETE'
      }
    );

    setProductos(
      productos.filter(
        (p) => p._id !== id
      )
    );

  } catch(error) {

    console.log(error);

  }

};

const productosFiltrados =
productos.filter((item) =>

  item.nombre
  .toLowerCase()
  .includes(
    busqueda.toLowerCase()
  )

);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        Lista de productos
      </Text>

      <TextInput
        style={styles.buscador}
        placeholder="Buscar producto..."
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <View style={styles.tabla}>

        <View style={styles.encabezado}>
          <Text style={styles.header}>Producto</Text>
          <Text style={styles.header}>Precio</Text>
          <Text style={styles.header}>Stock</Text>
        </View>

        {productosFiltrados.map((item) => (

  <View
    key={item._id}
    style={styles.fila}
  >

    <Text>{item.nombre}</Text>

    <Text>${item.precio}</Text>

    <View style={styles.acciones}>

      <Text>{item.stock}</Text>

      <TouchableOpacity
        style={styles.icono}
        onPress={() =>
          navigation.navigate('EditarProducto', { producto: item })
        }
      >
        <Feather
          name="edit"
          size={18}
          color="#444"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.icono}
        onPress={() =>
        eliminarProducto(item._id)
        }
      >
        <Feather
          name="trash-2"
          size={18}
          color="red"
        />
      </TouchableOpacity>

    </View>

  </View>

))}

      </View>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('EditarProducto')}
      >
        <Text style={styles.textoBoton}>
          Agregar producto
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => navigation.goBack()}
      >
        <Text>Regresar al menú</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
  },

  buscador: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },

  tabla: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },

  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },

  header: {
    fontWeight: 'bold',
  },

  acciones: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icono: {
    marginLeft: 10,
  },

  boton: {
    backgroundColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
  },

  botonSecundario: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
});