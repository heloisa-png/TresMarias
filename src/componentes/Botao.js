// Componente de botão reutilizável
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function Botao({
  titulo,
  onPress,
  cor = '#F2C94C',
  corTexto = '#332B1D',
  disabled = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        { backgroundColor: cor },
        disabled && styles.desabilitado,
      ]}
      onPress={onPress}
      activeOpacity={0.78}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      disabled={disabled}
    >
      <Text style={[styles.texto, { color: corTexto }]}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 52,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    elevation: 4,
    shadowColor: '#806000',
    shadowOpacity: 0.14,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  desabilitado: {
    opacity: 0.6,
  },
  texto: {
    color: '#332B1D',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
});
