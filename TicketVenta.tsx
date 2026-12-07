import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';

export default function TicketVenta({
  route,
}: any) {

  const {
    carrito,
    total,
  } = route.params;

  const fechaActual =
    new Date().toLocaleDateString();

  const folio = `V${Date.now()}`;

  return (

    <ScrollView
      style={styles.container}
    >

      <View style={styles.ticket}>

        <Image
            source={require('./login.jpeg')}
            style={styles.logo}
            resizeMode="contain"
        />

        <Text style={styles.nombreNegocio}>
          ABARROTES LAS{'\n'}
          DELICIAS
        </Text>

        <Text style={styles.subtitulo}>
          Comprobante de Venta
        </Text>

        <View style={styles.infoRow}>

          <Text style={styles.infoLabel}>
            Folio:
          </Text>

          <Text style={styles.infoValue}>
            {folio}
          </Text>

        </View>

        <View style={styles.infoRow}>

          <Text style={styles.infoLabel}>
            Fecha:
          </Text>

          <Text style={styles.infoValue}>
            {fechaActual}
          </Text>

        </View>

        <Text style={styles.separador}>
          -----------------------------------------
        </Text>

        <View style={styles.encabezado}>

          <Text style={styles.encabezadoTexto}>
            Producto
          </Text>

          <Text style={styles.encabezadoTexto}>
            Cant.
          </Text>

          <Text style={styles.encabezadoTexto}>
            Subtotal
          </Text>

        </View>

        {carrito.map(
          (
            item: any,
            index: number
          ) => (

            <View
              key={index}
              style={styles.fila}
            >

              <Text
                style={styles.producto}
              >
                {item.nombre}
              </Text>

              <Text
                style={styles.cantidad}
              >
                {item.cantidad}
              </Text>

              <Text
                style={styles.subtotal}
              >
                ${item.subtotal}.00
              </Text>

            </View>

          )
        )}

        <Text style={styles.separador}>
          -----------------------------------------
        </Text>

        <View style={styles.totalRow}>

          <Text style={styles.totalLabel}>
            TOTAL:
          </Text>

          <Text style={styles.totalValue}>
            ${total}.00
          </Text>

        </View>

        <Text style={styles.gracias}>
          GRACIAS POR SU COMPRA!
        </Text>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  ticket: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 25,
    borderRadius: 10,
  },

  logo: {
    width: 70,
    height: 70,
    alignSelf: 'center',
    marginBottom: 10,
  },

  nombreNegocio: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 20,
  },

  subtitulo: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  infoLabel: {
    fontSize: 16,
  },

  infoValue: {
    fontSize: 16,
  },

  separador: {
    textAlign: 'center',
    marginVertical: 15,
    color: '#444',
  },

  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  encabezadoTexto: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 3,
  },

  producto: {
    width: '50%',
  },

  cantidad: {
    width: '15%',
    textAlign: 'center',
  },

  subtotal: {
    width: '25%',
    textAlign: 'right',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  totalLabel: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  totalValue: {
    fontSize: 24,
  },

  gracias: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },

});