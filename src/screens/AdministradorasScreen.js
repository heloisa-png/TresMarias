
// Importando React
import React from 'react';

// Importando componentes
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// Tela das administradoras
export default function AdministradorasScreen({
  administradoras,
  administradoraAtiva,
  setAdministradoraAtiva,
}) {

  return (

    <View style={styles.container}>

      {/* Título */}
      <Text style={styles.titulo}>
        Equipe administrativa
      </Text>

      <Text style={styles.descricao}>
        Todas as administradoras possuem permissão
        para cadastrar, editar e excluir festas.
      </Text>

      {/* Percorre a lista de administradoras */}
      {administradoras.map((nome, index) => {

        // Verifica se a administradora está selecionada
        const selecionada = nome === administradoraAtiva;

        return (

          <TouchableOpacity
            key={index}

            // Altera a administradora ativa
            onPress={() => setAdministradoraAtiva(nome)}

            style={[
              styles.card,
              selecionada && styles.cardSelecionado,
            ]}
          >

            {/* Nome da administradora */}
            <Text style={styles.nome}>
              {nome}
            </Text>

            {/* Mostra o status */}
            <Text style={styles.status}>
              {selecionada
                ? 'Administradora ativa'
                : 'Administradora'}
            </Text>

            {/* Permissões */}
            <Text style={styles.permissao}>
              Permissão: cadastrar, editar e excluir
            </Text>

          </TouchableOpacity>

        );

      })}

    </View>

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
    fontSize: 26,
    fontWeight: '800',
    color: '#332B1D',
    letterSpacing: -0.4,
    marginBottom: 11,
  },
  descricao: {
    fontSize: 14,
    lineHeight: 21,
    color: '#786F5F',
    marginBottom: 23,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0E7CE',
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#4D3D12',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  cardSelecionado: {
    borderColor: '#E4BA35',
    borderWidth: 1.5,
    backgroundColor: '#FFF8DD',
  },
  nome: {
    fontSize: 17,
    fontWeight: '800',
    color: '#332B1D',
  },
  status: {
    color: '#A87500',
    marginTop: 8,
    fontWeight: '800',
  },
  permissao: {
    color: '#786F5F',
    marginTop: 8,
    fontSize: 13,
  },
});
