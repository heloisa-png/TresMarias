
// Importando React
import React, { useState } from 'react';

// Importando componentes
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

// Importando botão
import Botao from '../componentes/Botao';

function escaparHtml(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, caractere => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[caractere]));
}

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
  const [gerandoPdf, setGerandoPdf] = useState(false);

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

  function criarHtmlEvento() {
    const pessoas = evento.pessoas?.length
      ? evento.pessoas.map(escaparHtml).join(', ')
      : 'Nenhuma pessoa cadastrada';
    const materiais = evento.materiais?.length
      ? evento.materiais.map(escaparHtml).join(', ')
      : 'Nenhum material cadastrado';

    return `
      <!DOCTYPE html>
      <html lang="pt-BR">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <style>
            body { font-family: Arial, sans-serif; color: #332B1D; padding: 28px; }
            h1 { font-size: 24px; margin-bottom: 24px; }
            h2 { font-size: 16px; margin: 24px 0 8px; color: #786F5F; }
            p { font-size: 16px; line-height: 1.5; margin: 6px 0; }
            .preco { color: #16865B; font-size: 20px; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>${escaparHtml(evento.tipo)}</h1>
          <h2>Situação do evento</h2>
          <p>${status}</p>
          <h2>Data</h2>
          <p>${escaparHtml(evento.data)}</p>
          <h2>Local</h2>
          <p>${escaparHtml(evento.local)}</p>
          <h2>Preço do evento</h2>
          <p class="preco">${escaparHtml(precoFormatado)}</p>
          <h2>Pessoas escaladas</h2>
          <p>${pessoas}</p>
          <h2>Materiais para levar</h2>
          <p>${materiais}</p>
        </body>
      </html>
    `;
  }

  async function baixarPdf() {
    setGerandoPdf(true);

    try {
      const html = criarHtmlEvento();

      if (Platform.OS === 'web') {
        await Print.printAsync({ html });
        return;
      }

      const { uri } = await Print.printToFileAsync({ html });
      const compartilhamentoDisponivel = await Sharing.isAvailableAsync();

      if (!compartilhamentoDisponivel) {
        Alert.alert('PDF criado', `O arquivo foi salvo em ${uri}.`);
        return;
      }

      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Salvar ou compartilhar PDF',
        UTI: 'com.adobe.pdf',
      });
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível gerar o PDF da festa.');
    } finally {
      setGerandoPdf(false);
    }
  }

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

        titulo="Editar festa"

        onPress={() =>
          navigation.navigate('CadastroEvento', {
            evento: evento,
          })
        }

        cor="#8A6500"

        corTexto="#FFFFFF"

      />

      {/* Botão para baixar o PDF */}
      <Botao
        titulo={gerandoPdf ? 'Gerando PDF...' : 'Baixar em PDF'}
        onPress={baixarPdf}
        cor="#16865B"
        corTexto="#FFFFFF"
        disabled={gerandoPdf}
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
    fontSize: 30,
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
    fontSize: 15,
  },
  texto: {
    fontSize: 17,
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
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 13,
    color: '#332B1D',
  },
  item: {
    fontSize: 16,
    color: '#5D5445',
    marginBottom: 11,
    lineHeight: 22,
  },
  vazio: {
    color: '#786F5F',
    fontSize: 15,
  },
});
