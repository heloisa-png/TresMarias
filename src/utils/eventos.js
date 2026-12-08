export function converterData(data) {
  if (!data) return null;

  const partes = data.split('/').map(Number);
  if (partes.length !== 3) return null;

  const [dia, mes, ano] = partes;
  const resultado = new Date(ano, mes - 1, dia);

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

export function filtrarEventosPorPeriodo(eventos, periodo) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const seteDiasAtras = new Date(hoje);
  seteDiasAtras.setDate(seteDiasAtras.getDate() - 7);

  return eventos
    .map(evento => ({
      evento,
      dataConvertida: converterData(evento.data),
    }))
    .filter(item => {
      if (!item.dataConvertida) return false;

      if (periodo === 'proximos') {
        return item.dataConvertida >= hoje;
      }

      return item.dataConvertida < hoje &&
        item.dataConvertida >= seteDiasAtras;
    })
    .sort((a, b) => periodo === 'proximos'
      ? a.dataConvertida - b.dataConvertida
      : b.dataConvertida - a.dataConvertida
    )
    .map(item => item.evento);
}
