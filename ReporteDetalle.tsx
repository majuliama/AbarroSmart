import React,
{
  useEffect,
  useState
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ReporteDetalle({route}: any) {

  const { tipo } = route.params;

 const [masVendido,setMasVendido] = useState({producto:'', cantidad:0, porcentaje:0 });
 const [bajoStock, setBajoStock] = useState<any[]>([]);
 
 const [inventario, setInventario] = useState<any[]>([]);

 const [ganancia, setGanancia] = useState({
  ventasTotales: 0,
  costoTotal: 0,
  ganancia: 0,
  margen: 0
 });

 const [ventasDiarias,
setVentasDiarias] =
useState({

  cantidadVentas: 0,

  totalDia: 0,

  ventas: []

});

const [ventasSemanales,
setVentasSemanales] =
useState({

  cantidadVentas: 0,

  totalSemana: 0,

  ventas: []

});

const hoy = new Date();

const hace7Dias = new Date();

hace7Dias.setDate(
  hoy.getDate() - 7
);

useEffect(() => {

  fetch(
    'http://192.168.1.69:3000/productoMasVendido'
  )
    .then((response) => response.json())
    .then((data) =>
      setMasVendido(data)
    )
    .catch((error) =>
      console.log(error)
    );

  fetch(
    'http://192.168.1.69:3000/bajoStock'
  )
    .then((response) => response.json())
    .then((data) =>
      setBajoStock(data)
    )
    .catch((error) =>
      console.log(error)
    );

    fetch(
  'http://192.168.1.69:3000/inventario'
    )

    .then((response) =>
    response.json()
    )

    .then((data) =>
    setInventario(data)
    )

    .catch((error) =>
  console.log(error)
    );

    fetch(
      'http://192.168.1.69:3000/ganancia'
    )

    .then((response) =>
     response.json()
    )

    .then((data) =>
     setGanancia(data)
    )

    .catch((error) =>
    console.log(error)
    );

    fetch(
    'http://192.168.1.69:3000/ventasDiarias'
    )

    .then((response) =>
     response.json()
    )

    .then((data) =>
      setVentasDiarias(data)
    )

    .catch((error) =>
     console.log(error)
    );

    fetch(
      'http://192.168.1.69:3000/ventasSemanales'
    )

    .then((response) =>
      response.json()
    )

    .then((data) =>
      setVentasSemanales(data)
    )

    .catch((error) =>
      console.log(error)
    );

}, []);

  if(tipo === 'ventasDiarias') {

    return (

      <ScrollView
        style={styles.container}
      >

        <Text style={styles.nombre}>
          ABARROTES LAS{'\n'}
          DELICIAS
        </Text>

        <Text style={styles.titulo}>
          Reporte de Ventas Diarias
        </Text>

        <Text style={styles.linea}>
          -------------------------------------------------------------
        </Text>

        <Text style={styles.centro}>
          Fecha: {
            new Date()
            .toLocaleDateString()
          }
        </Text>

        <Text style={styles.centro}>
          Ventas registradas: {ventasDiarias.cantidadVentas}
        </Text>

        <Text style={styles.linea}>
          -------------------------------------------------------------
        </Text>

        <View style={styles.encabezado}>
          <Text>PRODUCTO</Text>
          <Text>CANT.</Text>
          <Text>IMPORTE</Text>
        </View>

        {ventasDiarias.ventas.map(
  (venta: any, index: number) => (

    venta.productos.map(
      (producto: any,
       subIndex: number) => (

        <View
          key={`${index}-${subIndex}`}
          style={styles.fila}
        >

          <Text>
            {producto.nombre}
          </Text>

          <Text>
            {producto.cantidad}
          </Text>

          <Text>
            ${producto.subtotal}
          </Text>

        </View>

      )
    )

  )
)}

        <Text style={styles.linea}>
          ----------------------------------------------------------
        </Text>

        <Text style={styles.total}>
          TOTAL DEL DÍA : ${ventasDiarias.totalDia}
        </Text>

        <Text style={styles.linea}>
          ----------------------------------------------------------
        </Text>

        <Text style={styles.fin}>
          Fin del Reporte
        </Text>

      </ScrollView>

    );

  }

  if(tipo === 'ventasSemanales') {

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.nombre}>
        ABARROTES LAS{'\n'}
        DELICIAS
      </Text>

      <Text style={styles.titulo}>
        Reporte de Ventas Semanales
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
  Semana:
</Text>

<Text style={styles.centro}>
  {
    hace7Dias.toLocaleDateString()
  }

  {' - '}

  {
    hoy.toLocaleDateString()
  }

</Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <View style={styles.encabezado}>
        <Text>Día</Text>
        <Text>Importe</Text>
      </View>

      {ventasSemanales.ventas?.map(
  (
    venta: any,
    index: number
  ) => (

    <View
      key={index}
      style={styles.fila}
    >

      <Text>

  {
    new Date(
      venta.fecha
    )
    .toLocaleDateString(
      'es-MX',
      {
        weekday: 'long'
      }
    )
    .replace(
      /^./,
      letra =>
      letra.toUpperCase()
    )
  }

  {' - '}

  {
    new Date(
      venta.fecha
    ).toLocaleDateString()
  }

</Text>


      <Text>
        ${venta.total}
      </Text>

    </View>

  )
)}

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.total}>
        TOTAL SEMANAL : ${ventasSemanales.totalSemana}
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.fin}>
        Fin del Reporte
      </Text>

    </ScrollView>

  );

}

    if(tipo === 'inventario') {

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.nombre}>
        ABARROTES LAS{'\n'}
        DELICIAS
      </Text>

      <Text style={styles.titulo}>
        Reporte de Inventario
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Fecha: {
          new Date()
          .toLocaleDateString()
        }
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <View style={styles.encabezado}>
        <Text>PRODUCTO</Text>
        <Text>CATEG.</Text>
        <Text>EXIST.</Text>
      </View>

      {inventario.map((item) => (

  <View
    key={item._id}
    style={styles.fila}
  >

    <Text>
      {item.nombre}
    </Text>

    <Text>
      {item.categoria}
    </Text>

    <Text>
      {item.stock}
    </Text>

  </View>

))}
      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.total}>
        TOTAL DE PRODUCTOS: {inventario.length}
      </Text>

      <Text style={styles.centro}>
        Última actualización:
      </Text>

      <Text style={styles.centro}>
        {new Date()
         .toLocaleDateString()}
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.fin}>
        Fin del Reporte
      </Text>

    </ScrollView>

  );

}

if(tipo === 'bajoStock') {

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.nombre}>
        ABARROTES LAS{'\n'}
        DELICIAS
      </Text>

      <Text style={styles.titulo}>
        Productos con Bajo Stock
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Fecha: {
          new Date()
          .toLocaleDateString()
        }
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <View style={styles.encabezado}>
        <Text>PRODUCTO</Text>
        <Text>EXIST.</Text>
      </View>

      {bajoStock.map((item) => (

  <View
    key={item._id}
    style={styles.fila}
  >

    <Text>
      {item.nombre}
    </Text>

    <Text>
      {item.stock}
    </Text>

  </View>

))}

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.total}>
        PRODUCTOS CON BAJO STOCK: {bajoStock.length}
      </Text>

      <Text style={styles.centro}>
        Acción recomendada:
      </Text>

      <Text style={styles.centro}>
        Reabastecer inventario
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.fin}>
        Fin del Reporte
      </Text>

    </ScrollView>

  );

}

if(tipo === 'productoMasVendido') {

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.nombre}>
        ABARROTES LAS{'\n'}
        DELICIAS
      </Text>

      <Text style={styles.titulo}>
        Producto Más Vendido
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Producto:
      </Text>

      <Text style={styles.centro}>
        {masVendido.producto}
    </Text>

      <Text style={styles.centro}>
        Cantidad Vendida:
      </Text>

      <Text style={styles.centro}>
        {masVendido.cantidad}
        {' unidades'}
    </Text>

      <Text style={styles.centro}>
        Porcentaje de Ventas:
      </Text>

      <Text style={styles.centro}>
        {masVendido.porcentaje}%
      </Text>

      <Text style={styles.centro}>
        Periodo:
      </Text>

      <Text style={styles.centro}>
        Semana Actual
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Producto con
      </Text>

      <Text style={styles.centro}>
        mayor demanda
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.fin}>
        Fin del Reporte
      </Text>

    </ScrollView>

  );

}

if(tipo === 'ganancia') {

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.nombre}>
        ABARROTES LAS{'\n'}
        DELICIAS
      </Text>

      <Text style={styles.titulo}>
        Ganancia Estimada
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Período:
      </Text>

      <Text style={styles.centro}>
        Semana Actual
      </Text>

      <Text style={styles.centro}>
        Ventas Totales:
      </Text>

      <Text style={styles.centro}>
        ${ganancia.ventasTotales}
      </Text>

      <Text style={styles.centro}>
        Costo Total:
      </Text>

      <Text style={styles.centro}>
        ${ganancia.costoTotal}
      </Text>

      <Text style={styles.centro}>
        Ganancia Estimada:
      </Text>

      <Text style={styles.centro}>
        ${ganancia.ganancia}
      </Text>

      <Text style={styles.centro}>
        Margen de Ganancia:
      </Text>

      <Text style={styles.centro}>
        {ganancia.margen}%
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.centro}>
        Resumen financiero
      </Text>

      <Text style={styles.centro}>
        generado automáticamente
      </Text>

      <Text style={styles.centro}>
        por el sistema
      </Text>

      <Text style={styles.linea}>
        --------------------------------
      </Text>

      <Text style={styles.fin}>
        Fin del Reporte
      </Text>

    </ScrollView>

  );

}

  return (
    <View style={styles.container}>
      <Text>Reporte no disponible</Text>
    </View>
  );

}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  nombre: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginTop: 20,
  },

  titulo: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 20,
  },

  linea: {
    textAlign: 'center',
    marginVertical: 15,
  },

  centro: {
    textAlign: 'center',
    marginVertical: 5,
  },

  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },

  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },

  total: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },

  fin: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 18,
  },

});