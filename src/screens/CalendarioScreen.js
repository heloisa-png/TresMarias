
// Importando React e useState
import React, { useState } from 'react';

// Importando componentes do React Native
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

// Importando o calendário
import { Calendar } from 'react-native-calendars';

// Tela do calendário
export default function CalendarioScreen({ eventos }) {

  // Guarda a data selecionada
  const [dataSelecionada, setDataSelecionada] = useState('');

  // Transforma a data DD/MM/AAAA em AAAA-MM-DD
  function converterData(data) {

    const partes = data.split('/');

    if (partes.length !== 3) {
      return '';
    }

    const [dia, mes, ano] = partes;

    return `${ano}-${mes}-${dia}`;
  }

  // Cria as marcações dos dias que possuem festas
  const datasMarcadas = {};

  eventos.forEach(evento => {

    const dataFormatada = converterData(evento.data);

    // Marca somente datas válidas no formato esperado
    if (/^\d{4}-\d{2}-\d{2}$/.test(dataFormatada)) {

      datasMarcadas[dataFormatada] = {
        marked: true,
        dotColor: '#D9A900',
      };

    }

  });

  // Marca também a data que o usuário selecionou
  if (dataSelecionada) {

    datasMarcadas[dataSelecionada] = {
      ...datasMarcadas[dataSelecionada],
      selected: true,
      selectedColor: '#D9A900',
    };

  }

  // Filtra as festas da data selecionada
  const festasDoDia = eventos.filter(evento => {

    return converterData(evento.data) === dataSelecionada;

  });

  return (

    <View style={styles.container}>

      {/* Título */}
      <Text style={styles.titulo}>
        Calendário de festas
      </Text>

      {/* Calendário mensal */}
      <Calendar

        style={styles.calendario}

        // Define a aparência do calendário
        theme={{
          backgroundColor: '#FFFFFF',
          calendarBackground: '#FFFFFF',
          todayTextColor: '#A87500',
          arrowColor: '#A87500',
          selectedDayBackgroundColor: '#E4BA35',
          selectedDayTextColor: '#332B1D',
          textSectionTitleColor: '#786F5F',
          dayTextColor: '#4B4232',
          textDisabledColor: '#C5C1CC',
          textMonthFontWeight: 'bold',
          textMonthFontSize: 19,
          textDayFontSize: 14,
          textDayHeaderFontWeight: '700',
        }}

        // Recebe os dias que possuem eventos
        markedDates={datasMarcadas}

        // Atualiza a data selecionada
        onDayPress={dia => {
          setDataSelecionada(dia.dateString);
        }}

      />

      {/* Título da lista de festas */}
      <Text style={styles.subtitulo}>
        Festas da data selecionada
      </Text>

      {/* Lista de eventos da data escolhida */}
      <FlatList

        data={festasDoDia}

        keyExtractor={item => item.id}

        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.tipo}>
              {item.tipo}
            </Text>

            <Text style={styles.texto}>
              Local: {item.local}
            </Text>

            <Text style={styles.texto}>
              Pessoas: {item.pessoas.length}
            </Text>

          </View>

        )}

        // Mensagem quando não existem festas na data
        ListEmptyComponent={

          <Text style={styles.vazio}>
            {dataSelecionada
              ? 'Nenhuma festa nesta data.'
              : 'Selecione um dia para visualizar as festas.'}
          </Text>

        }

      />

    </View>

  );
}

// Estilos do calendário
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEFA',
    padding: 20,
  },
  titulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.4,
    marginBottom: 17,
  },
  calendario: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 8,
    borderWidth: 1,
    borderColor: '#F0E7CE',
    elevation: 2,
    shadowColor: '#4D3D12',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '800',
    color: '#332B1D',
    marginTop: 22,
    marginBottom: 13,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0E7CE',
    elevation: 1,
  },
  tipo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#A87500',
    marginBottom: 7,
  },
  texto: {
    color: '#5D5445',
    marginTop: 4,
    fontSize: 14,
  },
  vazio: {
    color: '#786F5F',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 21,
  },
});
