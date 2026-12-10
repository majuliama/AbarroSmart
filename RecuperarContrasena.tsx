import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView
} from 'react-native';


export default function RecuperarContrasena({ navigation } : any) {

  const [nueva, setNueva] = useState('');
  const [usuario, setUsuario] = useState('');
  const [confirmar, setConfirmar] = useState('');

  const cambiarContrasena =
async () => {

  if(
    usuario === '' ||
    nueva === '' ||
    confirmar === ''
  ){

    Alert.alert(
      'Error',
      'Complete los campos'
    );

    return;

  }

  if(nueva !== confirmar){

    Alert.alert(
      'Error',
      'Las contraseñas no coinciden'
    );

    return;

  }

  try {

    const response =
    await fetch(
      'http://192.168.1.69:3000/recuperarContrasena',
      {

        method:'PUT',

        headers:{
          'Content-Type':
          'application/json'
        },

        body:
        JSON.stringify({

          usuario,

          contrasena:
          nueva

        })

      }
    );

    const data =
    await response.json();

    Alert.alert(
      'Éxito',
      data.mensaje
    );

    navigation.navigate(
      'Login'
    );

  }

  catch(error){

    console.log(error);

  }

};

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        Recuperar Contraseña
      </Text>

      <TextInput
        placeholder="Usuario"
        style={styles.input}
        value={usuario}
        onChangeText={setUsuario}
      />

      <TextInput
        placeholder="Nueva contraseña"
        secureTextEntry
        style={styles.input}
        value={nueva}
        onChangeText={setNueva}
      />

      <TextInput
        placeholder="Confirmar contraseña"
        secureTextEntry
        style={styles.input}
        value={confirmar}
        onChangeText={setConfirmar}
      />

      <TouchableOpacity
        style={styles.boton}
        onPress={cambiarContrasena}
      >
        <Text style={styles.textoBoton}>
          Cambiar contraseña
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15
  },

  boton: {
    backgroundColor: '#172338',
    padding: 15,
    borderRadius: 8
  },

  textoBoton: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});