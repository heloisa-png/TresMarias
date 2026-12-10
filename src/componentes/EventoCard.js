
// Importando React
import React from 'react';

// Importando componentes
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

// Componente que representa cada evento
export default function EventoCard({
  evento,
  onPress,
}) {

  // Separa a data do evento
  const partes = evento.data.split('/').map(Number);

  const [dia, mes, ano] = partes;

  // Cria a data do evento
  const dataEvento = new Date(ano, mes - 1, dia);

  dataEvento.setHours(0, 0, 0, 0);

  // Pega a data atual
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  // Verifica se o evento já aconteceu
  const concluido = dataEvento < hoje;

  // Formata o preço em reais
  const preco = Number(evento.preco || 0)
    .toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  return (

    <TouchableOpacity

      style={styles.card}

      onPress={onPress}

      activeOpacity={0.82}

    >

      {/* Nome da festa */}
      <Text style={styles.titulo}>
        {evento.tipo}
      </Text>

      {/* Data */}
      <Text style={styles.texto}>
        Data: {evento.data}
      </Text>

      {/* Local */}
      <Text style={styles.texto}>
        Local: {evento.local}
      </Text>

      {/* Preço */}
      <Text style={styles.texto}>
        Preço: {preco}
      </Text>

      {/* Situação */}
      <Text

        style={[
          styles.status,
          {
            color: concluido
              ? '#16A34A'
              : '#A87500',
          },
        ]}

      >

        {concluido
          ? 'Concluído'
          : 'Pendente'}

      </Text>

      {/* Acesso aos detalhes */}
      <View style={styles.detalhesContainer}>
        <Text style={styles.detalhes}>
          Ver detalhes →
        </Text>
      </View>

    </TouchableOpacity>

  );

}

// Estilos do componente
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E7CE',
    elevation: 2,
    shadowColor: '#4D3D12',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
  },
  titulo: {
    fontSize: 21,
    fontWeight: '700',
    color: '#332B1D',
    marginBottom: 11,
    letterSpacing: -0.3,
  },
  texto: {
    fontSize: 16,
    color: '#5D5445',
    marginBottom: 7,
  },
  status: {
    fontWeight: '800',
    marginTop: 8,
    fontSize: 15,
  },
  detalhesContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF4CC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8D28A',
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginTop: 13,
  },
  detalhes: {
    color: '#765400',
    fontWeight: '800',
    fontSize: 15,
  },
});
