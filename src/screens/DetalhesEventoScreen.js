
// Importando React
import React from 'react';

// Importando componentes
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

// Importando botão
import Botao from '../componentes/Botao';

// Função para converter a data
function converterData(data) {

  if (!data) return null;

  const partes = data.split('/').map(Number);

  if (partes.length !== 3) return null;

  const [dia, mes, ano] = partes;

  const resultado = new Date(ano, mes - 1, dia);

  // Verifica se a data é válida
  if (
    resultado.getFullYear() !== ano ||
    resultado.getMonth() !== mes - 1 ||
    resultado.getDate() !== dia
  ) {
    return null;
  }

  resultado.setHours(0, 0, 0, 0);

  return resultado;
}

// Tela de detalhes
export default function DetalhesEventoScreen({
  navigation,
  route,
  excluirEvento,
}) {

  // Recebe o evento enviado pela agenda
  const { evento } = route.params;

  // Pega a data atual
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  // Converte a data da festa
  const dataEvento = converterData(evento.data);

  // Verifica se o evento já aconteceu
  const concluido = dataEvento
    ? dataEvento < hoje
    : false;

  // Define o status
  const status = concluido
    ? 'Concluído'
    : 'Pendente';

  // Formata o preço
  const precoFormatado = Number(evento.preco || 0)
    .toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  // Função para excluir o evento
  function confirmarExclusao() {

    Alert.alert(

      'Excluir evento',

      'Deseja realmente excluir este evento?',

      [

        {
          text: 'Cancelar',
          style: 'cancel',
        },

        {
          text: 'Excluir',

          style: 'destructive',

          // Executa a exclusão
          onPress: async () => {

            try {

              // Remove o evento do armazenamento
              await excluirEvento(evento.id);

              // Volta para a agenda
              navigation.popToTop();

              Alert.alert(
                'Sucesso',
                'Evento excluído!'
              );

            } catch (erro) {

              Alert.alert(
                'Erro',
                'Não foi possível excluir o evento.'
              );

            }

          },

        },

      ]

    );

  }

  return (

    <ScrollView style={styles.container}>

      {/* Nome da festa */}
      <Text style={styles.titulo}>
        {evento.tipo}
      </Text>

      {/* Situação da festa */}
      <View style={styles.card}>

        <Text style={styles.label}>
          Situação do evento
        </Text>

        <Text

          style={[
            styles.status,
            {
              color: concluido
                ? '#16A34A'
                : '#D97706',
            },
          ]}

        >

          {status}

        </Text>

      </View>

      {/* Informações gerais */}
      <View style={styles.card}>

        <Text style={styles.label}>
          Data
        </Text>

        <Text style={styles.texto}>
          {evento.data}
        </Text>

        <Text style={styles.label}>
          Local
        </Text>

        <Text style={styles.texto}>
          {evento.local}
        </Text>

        {/* Preço */}
        <Text style={styles.label}>
          Preço do evento
        </Text>

        <Text style={styles.preco}>
          {precoFormatado}
        </Text>

      </View>

      {/* Pessoas escaladas */}
      <View style={styles.card}>

        <Text style={styles.subtitulo}>
          Pessoas escaladas
        </Text>

        {evento.pessoas?.length > 0 ? (

          evento.pessoas.map((pessoa, index) => (

            <Text
              key={index}
              style={styles.item}
            >
              • {pessoa}
            </Text>

          ))

        ) : (

          <Text style={styles.vazio}>
            Nenhuma pessoa cadastrada.
          </Text>

        )}

      </View>

      {/* Materiais para levar */}
      <View style={styles.card}>

        <Text style={styles.subtitulo}>
          Materiais para levar
        </Text>

        {evento.materiais?.length > 0 ? (

          evento.materiais.map((material, index) => (

            <Text
              key={index}
              style={styles.item}
            >
              • {material}
            </Text>

          ))

        ) : (

          <Text style={styles.vazio}>
            Nenhum material cadastrado.
          </Text>

        )}

      </View>

      {/* Botão para editar */}
      <Botao

        titulo="Editar evento"

        onPress={() =>
          navigation.navigate('CadastroEvento', {
            evento: evento,
          })
        }

      />

      {/* Botão para excluir */}
      <Botao

        titulo="Excluir evento"

        cor="#DC2626"

        corTexto="#FFFFFF"

        onPress={confirmarExclusao}

      />

    </ScrollView>

  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEFA',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.5,
    marginBottom: 20,
    marginTop: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0E7CE',
    elevation: 2,
    shadowColor: '#4D3D12',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  label: {
    fontWeight: '700',
    color: '#786F5F',
    marginBottom: 6,
    fontSize: 13,
  },
  texto: {
    fontSize: 16,
    color: '#4B4232',
    marginBottom: 16,
  },
  preco: {
    fontSize: 22,
    fontWeight: '800',
    color: '#16865B',
  },
  status: {
    fontWeight: '800',
    fontSize: 17,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 13,
    color: '#332B1D',
  },
  item: {
    fontSize: 15,
    color: '#5D5445',
    marginBottom: 11,
    lineHeight: 22,
  },
  vazio: {
    color: '#786F5F',
    fontSize: 14,
  },
});
