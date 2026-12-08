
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
import { converterData } from '../utils/eventos';

const COR_FESTA_FUTURA = '#F2C94C';
const COR_FESTA_PASSADA = '#6B7280';

// Tela do calendário
export default function CalendarioScreen({ eventos }) {

  // Guarda a data selecionada
  const [dataSelecionada, setDataSelecionada] = useState('');

  // Cria as marcações dos dias que possuem festas
  const datasMarcadas = {};
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  eventos.forEach(evento => {

    const dataEvento = converterData(evento.data);

    if (dataEvento) {
      const dataFormatada = [
        dataEvento.getFullYear(),
        String(dataEvento.getMonth() + 1).padStart(2, '0'),
        String(dataEvento.getDate()).padStart(2, '0'),
      ].join('-');
      const festaPassada = dataEvento < hoje;
      const corDestaque = festaPassada
        ? COR_FESTA_PASSADA
        : COR_FESTA_FUTURA;

      datasMarcadas[dataFormatada] = {
        marked: true,
        dotColor: festaPassada
          ? '#FFFFFF'
          : '#8A6500',
        selectedColor: corDestaque,
        selectedTextColor: festaPassada
          ? '#FFFFFF'
          : '#332B1D',
        customStyles: {
          container: {
            backgroundColor: corDestaque,
            borderRadius: 16,
          },
          text: {
            color: festaPassada ? '#FFFFFF' : '#332B1D',
            fontWeight: '800',
          },
        },
      };

    }

  });

  // Marca também a data que o usuário selecionou
  if (dataSelecionada) {
    const marcacaoExistente = datasMarcadas[dataSelecionada] || {};

    datasMarcadas[dataSelecionada] = {
      ...marcacaoExistente,
      selected: true,
      selectedColor: marcacaoExistente.selectedColor || '#E4BA35',
      selectedTextColor: marcacaoExistente.selectedTextColor || '#332B1D',
    };

  }

  // Filtra as festas da data selecionada
  const festasDoDia = eventos.filter(evento => {

    const dataEvento = converterData(evento.data);
    if (!dataEvento) return false;

    const dataFormatada = [
      dataEvento.getFullYear(),
      String(dataEvento.getMonth() + 1).padStart(2, '0'),
      String(dataEvento.getDate()).padStart(2, '0'),
    ].join('-');

    return dataFormatada === dataSelecionada;

  });

  return (

    <View style={styles.container}>

      {/* Título */}
      <Text style={styles.titulo}>
        Calendário de festas
      </Text>

      {/* Calendário mensal */}
      <Calendar
        markingType="custom"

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

      <View style={styles.legenda}>
        <View style={styles.itemLegenda}>
          <View style={[styles.pontoLegenda, styles.pontoFuturo]} />
          <Text style={styles.textoLegenda}>Festas futuras</Text>
        </View>
        <View style={styles.itemLegenda}>
          <View style={[styles.pontoLegenda, styles.pontoPassado]} />
          <Text style={styles.textoLegenda}>Festas passadas</Text>
        </View>
      </View>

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
  legenda: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 18,
    rowGap: 8,
    marginTop: 14,
  },
  itemLegenda: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pontoLegenda: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 7,
  },
  pontoFuturo: {
    backgroundColor: COR_FESTA_FUTURA,
  },
  pontoPassado: {
    backgroundColor: COR_FESTA_PASSADA,
  },
  textoLegenda: {
    color: '#786F5F',
    fontSize: 12,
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
