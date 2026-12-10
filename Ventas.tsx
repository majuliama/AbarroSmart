import React,{ useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';

import { Picker }
from '@react-native-picker/picker';
export default function Ventas({ navigation }: any) {

const [productos,setProductos] = useState<any[]>([]);
const [producto,setProducto] = useState('');
const [busqueda, setBusqueda] = useState('');
const [cantidad,setCantidad] = useState('');
const [carrito, setCarrito] = useState<any[]>([]);

useEffect(() => {

  fetch(
   'http://192.168.1.69:3000/productos'
  )

  .then((response) =>
    response.json()
  )

  .then((data) =>
    setProductos(data)
  )

  .catch((error) =>
    console.log(error)
  );

}, []);

const registrarVenta =
async () => {

  try {

    const response =
    await fetch(
      'http://192.168.1.69:3000/ventas',
      {
        method: 'POST',

        headers: {
          'Content-Type':
          'application/json'
        },

        body: JSON.stringify({
          productos: carrito,
          total: totalGeneral
        })

      }
    );

    if(response.ok){

      Alert.alert(
        'Venta registrada',
        'La venta fue registrada correctamente'
      );

    }

  } catch(error){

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

const agregarProducto =
() => {

  const productoSeleccionado =
  productos.find(
    (p) => p.nombre === producto
  );

  if(
    !productoSeleccionado ||
    !cantidad
  ){
    return;
  }

  const nuevoProducto = {

    nombre:
    productoSeleccionado.nombre,

    precio:
    productoSeleccionado.precio,

    cantidad:
    Number(cantidad),

    subtotal:
    productoSeleccionado.precio *
    Number(cantidad)

  };

  setCarrito([
    ...carrito,
    nuevoProducto
  ]);

  setProducto('');
  setCantidad('');

};

const totalGeneral =

carrito.reduce(

  (total, item) =>

  total + item.subtotal,

  0

);

  return (
    <ScrollView style={styles.container}> 

      <Text style={styles.titulo}>
        Registro de venta
      </Text>

      <Text style={styles.label}>
        Seleccionar producto
      </Text>

      <TextInput
  style={styles.input}
  placeholder="Buscar producto..."
  value={busqueda}
  onChangeText={setBusqueda}
/>


      <Picker
        selectedValue={producto}
        onValueChange={(itemValue) =>
          setProducto(itemValue)
        }
      >

  <Picker.Item
    label="Seleccione un producto"
    value=""
  />

  {productosFiltrados.map((item) => (

    <Picker.Item
      key={item._id}
      label={item.nombre}
      value={item.nombre}
    />

  ))}

</Picker>

      <Text style={styles.label}>
        Cantidad
      </Text>

      <TextInput
        style={styles.input}
        value={cantidad}
        onChangeText={setCantidad}
      />

      <View style={styles.resumen}>
        <Text>
          Precio unitario: ${
          productos.find(
            (p) => p.nombre === producto
          )?.precio || 0
          } MXN
        </Text>

        <Text>
          Cantidad: {cantidad || 0} pzas
        </Text>

<Text style={styles.total}>
  Total: ${
    (
      (productos.find(
        (p) => p.nombre === producto
      )?.precio || 0)
      *
      Number(cantidad || 0)
    )
  } MXN
</Text>
      </View>

      <View style={styles.resumen}>

  <Text style={styles.label}>
    Carrito
  </Text>

  {carrito.map((item, index) => (

    <Text key={index}>

      {item.nombre}

      {' x'}

      {item.cantidad}

      {' = $'}

      {item.subtotal}

    </Text>

  ))}

  <Text style={styles.total}>
    Total General: ${totalGeneral}
  </Text>

</View>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={agregarProducto}
      >
        <Text>
          Agregar al carrito
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={registrarVenta}
      >
        <Text style={styles.textoBoton}>
          Registrar venta
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          navigation.navigate(
            'TicketVenta',
            {
              carrito,
              total: totalGeneral
            }
          )
        }
      >
        <Text style={styles.textoBoton}>
          Generar ticket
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
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },

  resumen: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  total: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: 'bold',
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
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
});

