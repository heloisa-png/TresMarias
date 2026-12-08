
// Importando React e os hooks
import React, { useState, useEffect } from 'react';

// Importando componentes do React Native
import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

// Importando a navegação
import { NavigationContainer } from '@react-navigation/native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import {
  createStackNavigator,
} from '@react-navigation/stack';

// Importando os ícones
import { Ionicons } from '@expo/vector-icons';

// Importando o AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

// Importando as telas
import AgendaScreen from './src/screens/AgendaScreen';
import CadastroEventoScreen from './src/screens/CadastroEventoScreen';
import DetalhesEventoScreen from './src/screens/DetalhesEventoScreen';
import AdministradorasScreen from './src/screens/AdministradorasScreen';
import CalendarioScreen from './src/screens/CalendarioScreen';
import EventosPeriodoScreen from './src/screens/EventosPeriodoScreen';

// Criando os navegadores
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Chave utilizada para salvar os eventos
const CHAVE_STORAGE = '@festa_organizada:eventos';

// Lista das administradoras
const ADMINISTRADORAS = [
  'Administradora 1',
  'Administradora 2',
  'Administradora 3',
];

// Função que verifica se um evento passou dos 7 dias
function eventoExpirado(evento) {

  // Verifica se a data está preenchida corretamente
  if (!evento.data) return false;

  // Separa dia, mês e ano
  const partes = evento.data.split('/').map(Number);

  if (partes.length !== 3) return false;

  const [dia, mes, ano] = partes;

  // Cria a data do evento
  const dataEvento = new Date(ano, mes - 1, dia);

  // Verifica se a data é válida
  if (
    dataEvento.getFullYear() !== ano ||
    dataEvento.getMonth() !== mes - 1 ||
    dataEvento.getDate() !== dia
  ) {
    return false;
  }

  // Remove o horário para comparar somente os dias
  dataEvento.setHours(0, 0, 0, 0);

  // Pega a data atual
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  // Calcula quantos dias se passaram
  const diferenca = Math.floor(
    (hoje.getTime() - dataEvento.getTime()) /
    (1000 * 60 * 60 * 24)
  );

  // Exclui quando completar 7 dias ou mais
  return diferenca >= 7;
}

// Componente principal
export default function App() {

  // Estado dos eventos cadastrados
  const [eventos, setEventos] = useState([]);

  // Estado da administradora ativa
  const [administradoraAtiva, setAdministradoraAtiva] =
    useState(ADMINISTRADORAS[0]);

  // Estado de carregamento
  const [carregando, setCarregando] = useState(true);

  // Carrega os eventos quando o aplicativo abre
  useEffect(() => {

    async function carregarEventos() {

      try {

        // Busca os eventos salvos no dispositivo
        const dados = await AsyncStorage.getItem(CHAVE_STORAGE);

        if (dados !== null) {

          // Converte os dados para uma lista
          const lista = JSON.parse(dados);

          // Remove os eventos que passaram dos 7 dias
          const eventosValidos = lista.filter(
            evento => !eventoExpirado(evento)
          );

          // Atualiza o estado
          setEventos(eventosValidos);

          // Atualiza o armazenamento
          await AsyncStorage.setItem(
            CHAVE_STORAGE,
            JSON.stringify(eventosValidos)
          );

        }

      } catch (erro) {

        console.log('Erro ao carregar eventos:', erro);

      } finally {

        setCarregando(false);

      }
    }

    carregarEventos();

  }, []);

  // Verifica eventos expirados enquanto o app estiver aberto
  useEffect(() => {

    // Aguarda o carregamento inicial
    if (carregando) return;

    async function verificarEventos() {

      try {

        // Busca os dados salvos
        const dados = await AsyncStorage.getItem(CHAVE_STORAGE);

        if (dados === null) return;

        const lista = JSON.parse(dados);

        // Mantém somente os eventos válidos
        const eventosValidos = lista.filter(
          evento => !eventoExpirado(evento)
        );

        // Verifica se algum evento foi excluído
        if (eventosValidos.length !== lista.length) {

          // Salva a lista atualizada
          await AsyncStorage.setItem(
            CHAVE_STORAGE,
            JSON.stringify(eventosValidos)
          );

          // Atualiza a tela
          setEventos(eventosValidos);

        }

      } catch (erro) {

        console.log('Erro na limpeza automática:', erro);

      }
    }

    // Verifica a cada hora
    const intervalo = setInterval(
      verificarEventos,
      60 * 60 * 1000
    );

    // Limpa o intervalo quando necessário
    return () => clearInterval(intervalo);

  }, [carregando]);

  // Função para cadastrar ou editar eventos
  async function salvarEvento(evento) {

    // Verifica se o evento já existe
    const existe = eventos.some(
      item => String(item.id) === String(evento.id)
    );

    let atualizados;

    if (existe) {

      // Atualiza o evento existente
      atualizados = eventos.map(item =>
        String(item.id) === String(evento.id)
          ? evento
          : item
      );

    } else {

      // Adiciona um novo evento
      atualizados = [...eventos, evento];

    }

    try {

      // Salva primeiro no armazenamento
      await AsyncStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify(atualizados)
      );

      // Atualiza a lista na tela
      setEventos(atualizados);

    } catch (erro) {

      console.log('Erro ao salvar evento:', erro);

      throw erro;

    }
  }

  // Função para excluir um evento
  async function excluirEvento(id) {

    try {

      // Busca a lista mais recente salva no dispositivo
      const dados = await AsyncStorage.getItem(CHAVE_STORAGE);
      const listaAtual = dados ? JSON.parse(dados) : eventos;

      // Remove somente o evento selecionado
      const atualizados = listaAtual.filter(
        item => String(item.id) !== String(id)
      );

      // Salva a lista sem o evento excluído
      await AsyncStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify(atualizados)
      );

      // Atualiza a agenda imediatamente
      setEventos(atualizados);

    } catch (erro) {

      console.log('Erro ao excluir evento:', erro);
      throw erro;

    }
  }

  // Mostra o carregamento inicial
  if (carregando) {

    return (

      <View style={styles.carregando}>

        <ActivityIndicator
          size="large"
          color="#D9A900"
        />

      </View>

    );
  }

  return (

    <NavigationContainer>

      {/* Navegação das abas inferiores */}
      <Tab.Navigator

        screenOptions={{

          headerShown: false,

          tabBarActiveTintColor: '#A87500',

          tabBarInactiveTintColor: '#958B78',

          tabBarStyle: {
            height: 68,
            paddingBottom: 8,
            paddingTop: 8,
            backgroundColor: '#FFFFFF',
            borderTopColor: '#F0E7CE',
            borderTopWidth: 1,
            elevation: 16,
            shadowColor: '#4D3D12',
            shadowOpacity: 0.09,
            shadowRadius: 14,
            shadowOffset: { width: 0, height: -5 },
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
            marginTop: 2,
          },

        }}

      >

        {/* Aba Agenda */}
        <Tab.Screen

          name="AgendaTab"

          options={{

            title: 'Agenda',

            tabBarIcon: ({ color, size }) => (

              <Ionicons
                name="calendar-outline"
                color={color}
                size={size}
              />

            ),

          }}

        >

          {() => (

            // Stack de telas da agenda
            <Stack.Navigator>

              {/* Tela inicial */}
              <Stack.Screen

                name="Agenda"

                options={{
                  title: 'Festa Organizada',
                  headerStyle: {
                    backgroundColor: '#FFFFFF',
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E7CE',
                  },
                  headerTintColor: '#332B1D',
                  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
                }}

              >

                {props => (

                  <AgendaScreen
                    {...props}
                    eventos={eventos}
                    administradoraAtiva={administradoraAtiva}
                  />

                )}

              </Stack.Screen>

              {/* Tela de cadastro */}
              <Stack.Screen

                name="CadastroEvento"

                options={{
                  title: 'Cadastrar evento',
                  headerStyle: {
                    backgroundColor: '#FFFFFF',
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E7CE',
                  },
                  headerTintColor: '#332B1D',
                  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
                }}

              >

                {props => (

                  <CadastroEventoScreen
                    {...props}
                    salvarEvento={salvarEvento}
                  />

                )}

              </Stack.Screen>

              {/* Tela de detalhes */}
              <Stack.Screen

                name="DetalhesEvento"

                options={{
                  title: 'Detalhes do evento',
                  headerStyle: {
                    backgroundColor: '#FFFFFF',
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E7CE',
                  },
                  headerTintColor: '#332B1D',
                  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
                }}

              >

                {props => (

                  <DetalhesEventoScreen
                    {...props}
                    excluirEvento={excluirEvento}
                  />

                )}

              </Stack.Screen>

              <Stack.Screen
                name="ProximosEventos"
                options={{
                  title: 'Próximas festas',
                  headerStyle: {
                    backgroundColor: '#FFFFFF',
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E7CE',
                  },
                  headerTintColor: '#332B1D',
                  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
                }}
              >
                {props => (
                  <EventosPeriodoScreen
                    {...props}
                    eventos={eventos}
                    periodo="proximos"
                  />
                )}
              </Stack.Screen>

              <Stack.Screen
                name="UltimosEventos"
                options={{
                  title: 'Festas recentes',
                  headerStyle: {
                    backgroundColor: '#FFFFFF',
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F0E7CE',
                  },
                  headerTintColor: '#332B1D',
                  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
                }}
              >
                {props => (
                  <EventosPeriodoScreen
                    {...props}
                    eventos={eventos}
                    periodo="ultimos"
                  />
                )}
              </Stack.Screen>

            </Stack.Navigator>

          )}

        </Tab.Screen>

        {/* Aba Calendário */}
        <Tab.Screen

          name="Calendario"

          options={{

            title: 'Calendário',

            headerShown: true,
            headerStyle: {
              backgroundColor: '#FFFFFF',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: '#F0E7CE',
            },
            headerTintColor: '#332B1D',
            headerTitleStyle: {
              fontWeight: '800',
              fontSize: 17,
            },

            tabBarIcon: ({ color, size }) => (

              <Ionicons
                name="calendar"
                color={color}
                size={size}
              />

            ),

          }}

        >

          {() => (

            <CalendarioScreen
              eventos={eventos}
            />

          )}

        </Tab.Screen>

        {/* Aba Administradoras */}
        <Tab.Screen

          name="Administradoras"

          options={{

            title: 'Equipe',

            headerShown: true,
            headerStyle: {
              backgroundColor: '#FFFFFF',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 1,
              borderBottomColor: '#F0E7CE',
            },
            headerTintColor: '#332B1D',
            headerTitleStyle: {
              fontWeight: '800',
              fontSize: 17,
            },

            tabBarIcon: ({ color, size }) => (

              <Ionicons
                name="people-outline"
                color={color}
                size={size}
              />

            ),

          }}

        >

          {() => (

            <AdministradorasScreen

              administradoras={ADMINISTRADORAS}

              administradoraAtiva={administradoraAtiva}

              setAdministradoraAtiva={setAdministradoraAtiva}

            />

          )}

        </Tab.Screen>

      </Tab.Navigator>

    </NavigationContainer>

  );
}

// Estilos gerais
const styles = StyleSheet.create({

  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFEFA',
  },

});
