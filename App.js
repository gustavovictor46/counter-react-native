import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const decrementar = () => {
    setContador(contador - 1);
  };

  const resetar = () => {
    setContador(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botaoReset} onPress={resetar}>
        <Text style={styles.textoBotao}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  numero: {
    fontSize: 48,
    marginBottom: 20,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
  },
  botaoMais: {
    backgroundColor: 'green',
    padding: 15,
    margin: 10,
    borderRadius: 8,
  },
  botaoMenos: {
    backgroundColor: 'red',
    padding: 15,
    margin: 10,
    borderRadius: 8,
  },
  botaoReset: {
    backgroundColor: 'gray',
    padding: 15,
    marginTop: 10,
    borderRadius: 8,
  },
  textoBotao: {
    color: 'white',
    fontSize: 20,
  },
});
