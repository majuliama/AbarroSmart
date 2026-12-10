import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';

export default function EditarProducto({ navigation, route }: any) {
  const producto = route?.params?.producto;
  const [nombre, setNombre] = useState(producto?.nombre || '');
  const [precio, setPrecio] = useState(String(producto?.precio || ''));
  const [stock, setStock] = useState(String(producto?.stock || ''));
  const [fechaCaducidad, setFechaCaducidad] =  useState(producto?.fechaCaducidad || '');
  const [categoria,setCategoria] = useState(producto?.categoria || '');

  const guardarProducto = async () => {

    try {

      const response = await fetch(
        'http://192.168.1.69:3000/productos',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            nombre,
            categoria,
            precio: Number(precio),
            stock: Number(stock),
            fechaCaducidad,
          }),
        }
      );

      if (response.ok) {

        alert('Producto guardado');

        navigation.goBack();

      }

    } catch (error) {

      console.log(error);

    }

  };

const actualizarProducto = async () => {

  try {

    await fetch(
      `http://192.168.1.69:3000/productos/${producto._id}`,
      {
        method: 'PUT',

        headers: {
          'Content-Type':
          'application/json',
        },

        body: JSON.stringify({
          nombre,
          categoria,
          precio: Number(precio),
          stock: Number(stock),
          fechaCaducidad,
        }),
      }
    );

    alert(
      'Producto actualizado'
    );

    navigation.goBack();

  } catch(error) {

    console.log(error);

  }

};



  return (
  <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        Editar producto
      </Text>

      <Text style={styles.label}>
        Nombre del producto
      </Text>

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>
        Categoría
      </Text>

      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
        placeholder="Bebidas, Lácteos, Abarrotes..."
      />

      <Text style={styles.label}>
        Precio de venta
      </Text>

      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
      />

      <Text style={styles.label}>
        Existencias disponibles
      </Text>

      <TextInput
        style={styles.input}
        value={stock}
        onChangeText={setStock}
      />

      <Text style={styles.label}>
        Fecha de caducidad
      </Text>

      <TextInput
        style={styles.input}
        value={fechaCaducidad}
        onChangeText={setFechaCaducidad}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={producto
          ? actualizarProducto
          : guardarProducto
        }
      >
      <Text style={styles.textoBoton}>
        Guardar
      </Text>
      </TouchableOpacity>

      <TouchableOpacity
  style={styles.boton}
  onPress={() =>
    Alert.alert(
      'Cancelar cambios',
      '¿Desea salir sin guardar los cambios?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Sí',
          onPress: () => navigation.goBack(),
        },
      ]
    )
  }
>
  <Text style={styles.textoBoton}>
    Cancelar
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.botonSecundario}
  onPress={() => navigation.goBack()}
>
  <Text>
    Regresar a Lista de productos
  </Text>
</TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() => navigation.navigate('MenuPrincipal')}
      >
        <Text>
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

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },

  boton: {
    backgroundColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
  },

  botonSecundario: {
    borderWidth: 1,
    borderColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
});