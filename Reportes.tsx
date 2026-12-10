import React, {
  useEffect,
  useState
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function Reportes({
  navigation
}: any) {

  const [reporte,
  setReporte] = useState({

    totalVentas: 0,

    ingresos: 0,

    bajoStock: 0,

    totalProductos: 0

  });

  useEffect(() => {

    fetch(
      'http://192.168.1.69:3000/reportes'
    )

    .then((response) =>
      response.json()
    )

    .then((data) =>
      setReporte(data)
    )

    .catch((error) =>
      console.log(error)
    );

  }, []);

  return (

    <ScrollView
      style={styles.container}
    >

      <Text
        style={styles.titulo}
      >
        Reportes
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>
          INGRESOS TOTALES
        </Text>

        <Text style={styles.valor}>
          ${reporte.ingresos} MXN
        </Text>

      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>
          VENTAS REGISTRADAS
        </Text>

        <Text style={styles.valor}>
          {reporte.totalVentas}
        </Text>

      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>
          TOTAL DE PRODUCTOS
        </Text>

        <Text style={styles.valor}>
          {reporte.totalProductos}
        </Text>

      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>
          PRODUCTOS BAJOS EN STOCK
        </Text>

        <Text style={styles.valor}>
          {reporte.bajoStock}
        </Text>

      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.label}>
          GANANCIA ESTIMADA
        </Text>

        <Text style={styles.valor}>
          ${reporte.ingresos}
        </Text>

      </View>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          navigation.navigate(
            'ReportesPDF'
          )
        }
      >

        <Text
          style={styles.textoBoton}
        >
          Generar reporte
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonSecundario}
        onPress={() =>
          navigation.navigate(
            'MenuPrincipal'
          )
        }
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

  tarjeta: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },

  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },

  valor: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  boton: {
    backgroundColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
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
    marginBottom: 20,
  },

});