import 'react-native-gesture-handler';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './Login';
import RecuperarContrasena from './RecuperarContrasena';
import MenuPrincipal from './MenuPrincipal';

import ListaProductos from './ListaProductos';
import EditarProducto from './EditarProducto';

import Inventario from './Inventario';

import Ventas from './Ventas';
import TicketVenta from './TicketVenta';

import Reportes from './Reportes';
import ReportesPDF from './ReportesPDF';
import ReporteDetalle from './ReporteDetalle';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="RecuperarContrasena"
          component={RecuperarContrasena}
        />

        <Stack.Screen
          name="MenuPrincipal"
          component={MenuPrincipal}
        />

        <Stack.Screen
          name="ListaProductos"
          component={ListaProductos}
        />

        <Stack.Screen
          name="EditarProducto"
          component={EditarProducto}
        />

        <Stack.Screen
          name="Inventario"
          component={Inventario}
        />

        <Stack.Screen
          name="Ventas"
          component={Ventas}
        />

        <Stack.Screen
          name="TicketVenta"
          component={TicketVenta}
          options={{
            headerShown: false
          }}
        />

        <Stack.Screen
          name="Reportes"
          component={Reportes}
        />

        <Stack.Screen
          name="ReportesPDF"
          component={ReportesPDF}
        />

        <Stack.Screen
          name="ReporteDetalle"
          component={ReporteDetalle}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
}
