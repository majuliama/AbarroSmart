import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function Inventario({ navigation }: any) {
  const [productos,setProductos] = useState<any[]>([]);
  const [busqueda,setBusqueda] =useState('');

  useEffect(() => {

  fetch(
    'http://192.168.1.69:3000/inventario'
  )

  .then((response) =>
    response.json()
  )

  .then((data) => {
    setProductos(data);
  })

  .catch((error) => {
    console.log(error);
  });

}, []);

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
        Inventario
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
          <Text style={styles.header}>Existencias</Text>
        </View>

        {productosFiltrados.map((item) => (

  <View
    key={item._id}
    style={styles.fila}
  >

    <Text>{item.nombre}</Text>

    <Text>${item.precio}</Text>

    <Text
      style={
        item.stock <= 15
        ? styles.alerta
        : undefined
      }
    >
      {item.stock}
    </Text>

  </View>

))}

      </View>

      <Text style={styles.subtitulo}>
        Productos bajos en stock
      </Text>

      <View style={styles.tarjeta}>

  {productosFiltrados
  .filter((item) => item.stock <= 15)
    .map((item) => (

      <View
        key={item._id}
        style={styles.fila}
      >

        <Text>{item.nombre}</Text>

        <Text style={styles.alerta}>
          {item.stock} pzas
        </Text>

      </View>

    ))
  }

</View>

      <Text style={styles.subtitulo}>
        Productos próximos a caducar
      </Text>

      <View style={styles.tarjeta}>

        {[...productosFiltrados]

  .sort(
    (a, b) =>
      new Date(a.fechaCaducidad).getTime() -
      new Date(b.fechaCaducidad).getTime()
  )

  .slice(0, 5)

  .map((item) => (

    <View
      key={item._id}
      style={styles.fila}
    >

      <Text>{item.nombre}</Text>

      <Text style={styles.alerta}>
        {item.fechaCaducidad}
      </Text>

    </View>

))}

      </View>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('MenuPrincipal')}
      >
        <Text style={styles.textoBoton}>
          Regresar al menú
        </Text>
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
    marginVertical: 5,
  },

  header: {
    fontWeight: 'bold',
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  tarjeta: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },

  alerta: {
    color: '#E67E22',
    fontWeight: 'bold',
  },

  boton: {
    backgroundColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
  },
});