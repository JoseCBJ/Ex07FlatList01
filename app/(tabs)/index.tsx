import { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const styles = StyleSheet.create({
  default: {
    flex: 1,
    backgroundColor: 'blue',
    padding: 15,
    paddingTop: 20,
  },
});

export default function ListaChamadas(){
  const [verLista, setVerlista] = useState(false);
  const chamados = [
    {id: '1', descricao: 'Motor não liga'},
    {id: '2', descricao: 'Não conecta na internet'},
    {id: '3', descricao: 'Erro na VPN'},
  ];

  return (
  <View style={styles.default}> 
    <Text>Lista de chamados</Text>
    
    <TouchableOpacity onPress={() => setVerlista(!verLista)}>
      <Text style={{ padding: 10, backgroundColor: '#ccc', textAlign: 'center' }}>
        {verLista ? "Ocultar Cadastros" : "Visualizar Cadastros"}
      </Text>
    </TouchableOpacity>

    {verLista ? (
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={chamados}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <Text style={{ padding: 10 }}>{item.descricao}</Text>}
        />
      </View>
    ) : null}
  </View>
);

}