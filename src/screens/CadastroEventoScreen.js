
// Importando React e useState
import React, { useState } from 'react';

// Importando componentes
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

// Importando botão reutilizável
import Botao from '../componentes/Botao';

// Tela de cadastro e edição
export default function CadastroEventoScreen({
  navigation,
  route,
  salvarEvento,
}) {

  // Verifica se existe um evento para editar
  const eventoExistente = route.params?.evento;

  // Estados dos campos
  const [tipo, setTipo] = useState(
    eventoExistente?.tipo || ''
  );

  const [data, setData] = useState(
    eventoExistente?.data || ''
  );

  const [local, setLocal] = useState(
    eventoExistente?.local || ''
  );

  const [pessoas, setPessoas] = useState(
    eventoExistente?.pessoas?.join(', ') || ''
  );

  const [materiais, setMateriais] = useState(
    eventoExistente?.materiais?.join(', ') || ''
  );

  // Novo estado para o preço
  const [preco, setPreco] = useState(
    eventoExistente?.preco?.toString() || ''
  );

  // Função para cadastrar ou atualizar
  async function cadastrar() {

    // Verifica os campos obrigatórios
    if (
      !tipo.trim() ||
      !data.trim() ||
      !local.trim()
    ) {

      Alert.alert(
        'Atenção',
        'Preencha o tipo, a data e o local.'
      );

      return;
    }

    // Verifica o formato da data
    const formatoData = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!formatoData.test(data.trim())) {

      Alert.alert(
        'Data inválida',
        'Use o formato DD/MM/AAAA.'
      );

      return;
    }

    // Separa os números da data
    const [dia, mes, ano] = data.split('/').map(Number);

    // Verifica se a data realmente existe
    const dataValidada = new Date(ano, mes - 1, dia);

    if (
      dataValidada.getFullYear() !== ano ||
      dataValidada.getMonth() !== mes - 1 ||
      dataValidada.getDate() !== dia
    ) {

      Alert.alert(
        'Data inválida',
        'Informe uma data válida.'
      );

      return;
    }

    // Converte o preço para número
    const precoNumerico = Number(
      preco.trim().replace(',', '.')
    );

    // Verifica se o preço é válido
    if (
      preco.trim() !== '' &&
      (
        !Number.isFinite(precoNumerico) ||
        precoNumerico < 0
      )
    ) {

      Alert.alert(
        'Preço inválido',
        'Informe um preço válido.'
      );

      return;
    }

    // Organiza os dados do evento
    const novoEvento = {

      // Mantém o ID quando estiver editando
      id: eventoExistente?.id || String(Date.now()),

      tipo: tipo.trim(),

      data: data.trim(),

      local: local.trim(),

      // Salva o preço como número
      preco: preco.trim() === ''
        ? 0
        : precoNumerico,

      // Transforma os nomes em uma lista
      pessoas: pessoas
        .split(',')
        .map(item => item.trim())
        .filter(item => item !== ''),

      // Transforma os materiais em uma lista
      materiais: materiais
        .split(',')
        .map(item => item.trim())
        .filter(item => item !== ''),

    };

    try {

      // Envia os dados para o App.js
      await salvarEvento(novoEvento);

      Alert.alert(
        'Sucesso',
        'Evento salvo com sucesso!'
      );

      // Retorna para a agenda
      if (eventoExistente) {

        navigation.popToTop();

      } else {

        navigation.goBack();

      }

    } catch (erro) {

      Alert.alert(
        'Erro',
        'Não foi possível salvar o evento.'
      );

    }

  }

  return (

    <ScrollView

      style={styles.container}

      keyboardShouldPersistTaps="handled"

    >

      {/* Título */}
      <Text style={styles.titulo}>

        {eventoExistente
          ? 'Editar evento'
          : 'Novo evento'}

      </Text>

      {/* Tipo de festa */}
      <Text style={styles.label}>
        Tipo de festa
      </Text>

      <TextInput

        style={styles.input}

        placeholder="Ex: Aniversário, casamento..."

        value={tipo}

        onChangeText={setTipo}

      />

      {/* Data da festa */}
      <Text style={styles.label}>
        Data da festa
      </Text>

      <TextInput

        style={styles.input}

        placeholder="DD/MM/AAAA"

        value={data}

        onChangeText={setData}

        keyboardType="numeric"

        maxLength={10}

      />

      {/* Local */}
      <Text style={styles.label}>
        Local da festa
      </Text>

      <TextInput

        style={styles.input}

        placeholder="Ex: Salão de festas"

        value={local}

        onChangeText={setLocal}

      />

      {/* Preço */}
      <Text style={styles.label}>
        Preço do evento (R$)
      </Text>

      <TextInput

        style={styles.input}

        placeholder="Ex: 1500,00"

        value={preco}

        onChangeText={setPreco}

        keyboardType="decimal-pad"

      />

      {/* Pessoas escaladas */}
      <Text style={styles.label}>
        Pessoas escaladas
      </Text>

      <TextInput

        style={[
          styles.input,
          styles.multilinha,
        ]}

        placeholder="Ex: Ana, Maria, João"

        value={pessoas}

        onChangeText={setPessoas}

        multiline

      />

      <Text style={styles.ajuda}>
        Separe os nomes por vírgula.
      </Text>

      {/* Materiais */}
      <Text style={styles.label}>
        Materiais para levar
      </Text>

      <TextInput

        style={[
          styles.input,
          styles.multilinha,
        ]}

        placeholder="Ex: Mesas, cadeiras, toalhas..."

        value={materiais}

        onChangeText={setMateriais}

        multiline

      />

      <Text style={styles.ajuda}>
        Separe os materiais por vírgula.
      </Text>

      {/* Botão salvar */}
      <Botao

        titulo="Salvar evento"

        onPress={cadastrar}

      />

    </ScrollView>

  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEFA',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 20,
  },
  titulo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
    marginTop: 15,
    color: '#5D5445',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7DDBF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#332B1D',
  },
  multilinha: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  ajuda: {
    color: '#786F5F',
    fontSize: 12,
    marginTop: 7,
    marginLeft: 3,
  },
});
