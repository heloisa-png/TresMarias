import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import EventoCard from '../componentes/EventoCard';
import { filtrarEventosPorPeriodo } from '../utils/eventos';

export default function EventosPeriodoScreen({
  navigation,
  eventos,
  periodo,
}) {
  const proximos = periodo === 'proximos';
  const eventosFiltrados = filtrarEventosPorPeriodo(eventos, periodo);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        {proximos ? 'Próximas festas' : 'Festas recentes'}
      </Text>

      <Text style={styles.descricao}>
        {proximos
          ? 'Eventos de hoje e das próximas datas.'
          : 'Eventos realizados nos últimos 7 dias.'}
      </Text>

      <FlatList
        data={eventosFiltrados}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <EventoCard
            evento={item}
            onPress={() => navigation.navigate('DetalhesEvento', {
              evento: item,
            })}
          />
        )}
        contentContainerStyle={
          eventosFiltrados.length === 0
            ? styles.listaVazia
            : styles.lista
        }
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.textoVazio}>
              {proximos
                ? 'Nenhuma festa futura cadastrada.'
                : 'Nenhuma festa realizada nos últimos 7 dias.'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEFA',
    paddingHorizontal: 20,
    paddingTop: 22,
  },
  titulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.4,
  },
  descricao: {
    color: '#786F5F',
    fontSize: 14,
    marginTop: 6,
    marginBottom: 18,
  },
  lista: {
    paddingBottom: 20,
  },
  listaVazia: {
    flexGrow: 1,
  },
  vazio: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E7CE',
    borderRadius: 18,
    padding: 24,
    marginTop: 10,
  },
  textoVazio: {
    color: '#786F5F',
    fontSize: 14,
    textAlign: 'center',
  },
});
