import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';

import * as Print from 'expo-print';

type ProductoCarrito = {
  nombre: string;
  cantidad: number;
  subtotal: number;
};

export default function TicketVenta({
  route,
  navigation,
}: any) {

  const carrito: ProductoCarrito[] =
    route.params?.carrito || [];

  const total = Number(route.params?.total || 0);

  const [folio] = useState(
    () => `V${Date.now()}`
  );

  const [fechaActual] = useState(
    () => new Date().toLocaleDateString('es-MX')
  );

  const formatoPrecio = (valor: number) => {
    return Number(valor).toFixed(2);
  };

  const escaparHTML = (texto: string) => {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  const generarPDF = async () => {

    try {

      const filas = carrito.map((item) => {

        return `
          <tr>
            <td>${escaparHTML(item.nombre)}</td>
            <td class="cantidad">${item.cantidad}</td>
            <td class="importe">
              $${formatoPrecio(item.subtotal)}
            </td>
          </tr>
        `;

      }).join('');

      const html = `
        <!DOCTYPE html>
        <html lang="es">

        <head>
          <meta charset="UTF-8">

          <style>

            @page {
              size: A4;
              margin: 15mm;
            }

            body {
              font-family: Arial, sans-serif;
              color: #000;
              padding: 15px;
            }

            .ticket {
              max-width: 500px;
              margin: auto;
            }

            .negocio {
              text-align: center;
              font-size: 23px;
              font-weight: bold;
              font-style: italic;
            }

            .subtitulo {
              text-align: center;
              font-size: 18px;
              margin-top: 15px;
              margin-bottom: 30px;
            }

            .info {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
            }

            .linea {
              border-top: 1px dashed #777;
              margin: 25px 0;
            }

            table {
              width: 100%;
              border-collapse: collapse;
            }

            th {
              text-align: left;
              padding-bottom: 12px;
            }

            td {
              padding: 8px 0;
              vertical-align: top;
            }

            .cantidad {
              text-align: center;
            }

            .importe {
              text-align: right;
            }

            .total {
              display: flex;
              justify-content: space-between;
              font-size: 23px;
              font-weight: bold;
              margin-top: 20px;
            }

            .gracias {
              text-align: center;
              font-size: 19px;
              font-weight: bold;
              font-style: italic;
              margin-top: 50px;
            }

          </style>
        </head>

        <body>

          <div class="ticket">

            <div class="negocio">
              ABARROTES LAS<br>
              DELICIAS
            </div>

            <div class="subtitulo">
              Comprobante de Venta
            </div>

            <div class="info">
              <span>Folio:</span>
              <span>${folio}</span>
            </div>

            <div class="info">
              <span>Fecha:</span>
              <span>${fechaActual}</span>
            </div>

            <div class="linea"></div>

            <table>

              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cant.</th>
                  <th style="text-align:right">
                    Subtotal
                  </th>
                </tr>
              </thead>

              <tbody>
                ${filas}
              </tbody>

            </table>

            <div class="linea"></div>

            <div class="total">
              <span>TOTAL:</span>
              <span>
                $${formatoPrecio(total)}
              </span>
            </div>

            <div class="gracias">
              ¡GRACIAS POR SU COMPRA!
            </div>

          </div>

        </body>
        </html>
      `;

      if (Platform.OS === 'web') {

        window.print();

      } else {

        await Print.printAsync({
          html,
        });

      }

    } catch (error) {

      console.log('Error al imprimir:', error);

      Alert.alert(
        'Error',
        'No se pudo abrir la impresión del ticket.'
      );

    }

  };

  return (

    <ScrollView style={styles.container}>

      <View style={styles.ticket}>

        <Image
          source={require('./login.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.nombreNegocio}>
          ABARROTES LAS{'\n'}DELICIAS
        </Text>

        <Text style={styles.subtitulo}>
          Comprobante de Venta
        </Text>

        <View style={styles.infoRow}>
          <Text>Folio:</Text>
          <Text>{folio}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text>Fecha:</Text>
          <Text>{fechaActual}</Text>
        </View>

        <View style={styles.linea} />

        <View style={styles.encabezado}>

          <Text style={styles.colProducto}>
            Producto
          </Text>

          <Text style={styles.colCantidad}>
            Cant.
          </Text>

          <Text style={styles.colSubtotal}>
            Subtotal
          </Text>

        </View>

        {carrito.map((item, index) => (

          <View
            key={index}
            style={styles.fila}
          >

            <Text style={styles.colProducto}>
              {item.nombre}
            </Text>

            <Text style={styles.colCantidad}>
              {item.cantidad}
            </Text>

            <Text style={styles.colSubtotal}>
              ${formatoPrecio(item.subtotal)}
            </Text>

          </View>

        ))}

        <View style={styles.linea} />

        <View style={styles.totalRow}>

          <Text style={styles.totalTexto}>
            TOTAL:
          </Text>

          <Text style={styles.totalTexto}>
            ${formatoPrecio(total)}
          </Text>

        </View>

        <Text style={styles.gracias}>
          ¡GRACIAS POR SU COMPRA!
        </Text>

      </View>

      <TouchableOpacity
        style={styles.botonPDF}
        onPress={generarPDF}
      >

        <Text style={styles.textoBoton}>
          Generar PDF
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botonRegresar}
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.textoBoton}>
          Regresar a Ventas
        </Text>

      </TouchableOpacity>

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
    fontSize: 22,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 20,
  },

  subtitulo: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 25,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  linea: {
    borderBottomWidth: 1,
    borderBottomColor: '#999',
    borderStyle: 'dashed',
    marginVertical: 20,
  },

  encabezado: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  fila: {
    flexDirection: 'row',
    marginVertical: 6,
  },

  colProducto: {
    width: '50%',
    fontWeight: '500',
  },

  colCantidad: {
    width: '15%',
    textAlign: 'center',
  },

  colSubtotal: {
    width: '35%',
    textAlign: 'right',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  totalTexto: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  gracias: {
    textAlign: 'center',
    marginTop: 45,
    marginBottom: 15,
    fontSize: 20,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },

  botonPDF: {
    backgroundColor: '#172746',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 15,
  },

  botonRegresar: {
    backgroundColor: '#666',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 10,
    marginBottom: 30,
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});