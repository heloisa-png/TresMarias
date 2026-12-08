
// Importando React
import React from 'react';

// Importando componentes do React Native
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Importando os componentes criados
import EventoCard from '../componentes/EventoCard';
import Botao from '../componentes/Botao';

// Função para transformar DD/MM/AAAA em data
function converterData(data) {

  if (!data) return null;

  const partes = data.split('/').map(Number);

  if (partes.length !== 3) return null;

  const [dia, mes, ano] = partes;

  const resultado = new Date(ano, mes - 1, dia);

  // Confere se a data é válida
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

// Tela inicial da agenda
export default function AgendaScreen({
  navigation,
  eventos,
  administradoraAtiva,
}) {

  // Pega a data atual
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  // Procura o próximo evento
  const proximosEventos = eventos

    // Converte as datas dos eventos
    .map(evento => ({
      ...evento,
      dataConvertida: converterData(evento.data),
    }))

    // Mantém os eventos de hoje ou futuros
    .filter(evento =>
      evento.dataConvertida &&
      evento.dataConvertida >= hoje
    )

    // Organiza do mais próximo para o mais distante
    .sort((a, b) =>
      a.dataConvertida - b.dataConvertida
    );

  // Seleciona o evento mais próximo
  const proximoEvento = proximosEventos[0] || null;

  // Calcula a data de sete dias atrás
  const seteDiasAtras = new Date(hoje);

  seteDiasAtras.setDate(
    seteDiasAtras.getDate() - 7
  );

  // Procura os eventos realizados nos últimos 7 dias
  const ultimosEventos = eventos

    .map(evento => ({
      ...evento,
      dataConvertida: converterData(evento.data),
    }))

    .filter(evento =>
      evento.dataConvertida &&
      evento.dataConvertida < hoje &&
      evento.dataConvertida >= seteDiasAtras
    )

    // Organiza do mais recente para o mais antigo
    .sort((a, b) =>
      b.dataConvertida - a.dataConvertida
    );

  // Seleciona o último evento realizado
  const ultimoEvento = ultimosEventos[0] || null;

  // Abre a tela de detalhes
  function abrirDetalhes(evento) {

    if (evento) {

      navigation.navigate('DetalhesEvento', {
        evento: evento,
      });

    }

  }

  return (

    <View style={styles.container}>

      {/* Título */}
      <Text style={styles.titulo}>
        Festa Organizada
      </Text>

      {/* Administradora ativa */}
      <Text style={styles.administradora}>
        Administradora: {administradoraAtiva}
      </Text>

      {/* Botões de acesso rápido */}
      <View style={styles.linhaBotoes}>

        {/* Botão próximo evento */}
        <TouchableOpacity

          style={styles.botaoProximo}

          onPress={() => abrirDetalhes(proximoEvento)}

        >

          <View style={styles.iconeContainer}>
            <Ionicons name="calendar-outline" size={22} color="#8A6500" />
          </View>

          <Text style={styles.textoBotao}>
            Próximo evento
          </Text>

          <Text style={styles.descricaoBotao}>

            {proximoEvento
              ? `${proximoEvento.tipo} - ${proximoEvento.data}`
              : 'Nenhum evento futuro'}

          </Text>

        </TouchableOpacity>

        {/* Botão último evento */}
        <TouchableOpacity

          style={styles.botaoUltimo}

          onPress={() => abrirDetalhes(ultimoEvento)}

        >

          <View style={styles.iconeContainer}>
            <Ionicons name="time-outline" size={22} color="#8A6500" />
          </View>

          <Text style={styles.textoBotao}>
            Último evento
          </Text>

          <Text style={styles.descricaoBotao}>

            {ultimoEvento
              ? `${ultimoEvento.tipo} - ${ultimoEvento.data}`
              : 'Nenhum nos últimos 7 dias'}

          </Text>

        </TouchableOpacity>

      </View>

      {/* Botão para cadastrar uma festa */}
      <Botao

        titulo="+ Adicionar evento"

        onPress={() =>
          navigation.navigate('CadastroEvento')
        }

      />

      {/* Título da lista */}
      <Text style={styles.subtitulo}>
        Eventos cadastrados
      </Text>

      {/* Lista de eventos */}
      <FlatList

        data={eventos}

        keyExtractor={item => String(item.id)}

        renderItem={({ item }) => (

          <EventoCard

            evento={item}

            onPress={() => abrirDetalhes(item)}

          />

        )}

        contentContainerStyle={{
          paddingBottom: 20,
        }}

        // Mensagem para lista vazia
        ListEmptyComponent={

          <View style={styles.vazio}>

            <Text style={styles.textoVazio}>
              Nenhum evento cadastrado.
            </Text>

            <Text style={styles.descricaoBotao}>
              Adicione sua primeira festa!
            </Text>

          </View>

        }

      />

    </View>

  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEFA',
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.6,
  },
  administradora: {
    color: '#786F5F',
    fontSize: 13,
    marginBottom: 18,
    marginTop: 6,
  },
  linhaBotoes: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 12,
  },
  botaoProximo: {
    flex: 1,
    backgroundColor: '#FFF7D8',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1D879',
  },
  botaoUltimo: {
    flex: 1,
    backgroundColor: '#FFFDF4',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E7CE',
  },
  iconeContainer: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F8E8A6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  textoBotao: {
    fontWeight: '800',
    color: '#332B1D',
    fontSize: 14,
  },
  descricaoBotao: {
    fontSize: 12,
    color: '#786F5F',
    marginTop: 8,
    lineHeight: 17,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: '800',
    marginTop: 12,
    marginBottom: 14,
    color: '#332B1D',
    letterSpacing: -0.2,
  },
  vazio: {
    alignItems: 'center',
    marginTop: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 28,
    borderWidth: 1,
    borderColor: '#F0E7CE',
  },
  textoVazio: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5D5445',
  },
});
