import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

export default function ReportesPDF({ navigation }: any) {

  const generarPDF = (reporte: string) => {
    Alert.alert(
      'PDF Generado',
      `Reporte: ${reporte}`
    );
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        Generación de Reportes
      </Text>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
          navigation.navigate(
            'ReporteDetalle',
            {
              tipo: 'ventasDiarias'
            }
          )
        }
      >
        <Text style={styles.nombreReporte}>
          Reporte de Ventas Diarias
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
  navigation.navigate(
    'ReporteDetalle',
    {
      tipo: 'ventasSemanales'
    }
  )
}
      >
        <Text style={styles.nombreReporte}>
          Reporte de Ventas Semanales
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
  navigation.navigate(
    'ReporteDetalle',
    {
      tipo: 'inventario'
    }
  )
}
      >
        <Text style={styles.nombreReporte}>
          Reporte de Inventario
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
  navigation.navigate(
    'ReporteDetalle',
    {
      tipo: 'bajoStock'
    }
  )
}
      >
        <Text style={styles.nombreReporte}>
          Productos Bajos en Stock
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
  navigation.navigate(
    'ReporteDetalle',
    {
      tipo: 'productoMasVendido'
    }
  )
}
      >
        <Text style={styles.nombreReporte}>
          Producto Más Vendido
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tarjeta}
        onPress={() =>
  navigation.navigate(
    'ReporteDetalle',
    {
      tipo: 'ganancia'
    }
  )
}
      >
        <Text style={styles.nombreReporte}>
          Ganancia Estimada
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBoton}>
          Regresar a Reportes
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
    padding: 18,
    marginBottom: 12,
  },

  nombreReporte: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  boton: {
    backgroundColor: '#172746',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },

  textoBoton: {
    color: '#fff',
    fontWeight: 'bold',
  },
});