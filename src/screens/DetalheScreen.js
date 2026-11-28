import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { buscarProduto } from '../api';
import { INTERVALO_ATUALIZACAO } from '../config';
import { listarAvaliacoes } from '../services/avaliacoes';

export default function DetalheScreen({ route }) {
  const { produtoId } = route.params || {};
  const [produto, setProduto] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;

    buscarProduto(produtoId)
      .then((dados) => {
        if (ativo) setProduto(dados);
      })
      .catch(() => {
        if (ativo) setErro('Erro ao carregar detalhes do produto.');
      });

    listarAvaliacoes(produtoId)
      .then((lista) => {
        if (ativo) setAvaliacoes(lista);
      })
      .catch(() => {
        if (ativo) setAvaliacoes([]);
      });

    const intervalo = setInterval(() => {
      buscarProduto(produtoId)
        .then((dados) => {
          if (ativo) setProduto(dados);
        })
        .catch(() => {});
    }, INTERVALO_ATUALIZACAO);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, [produtoId]);

  if (erro) {
    return (
      <View style={styles.container}>
        <Text>{erro}</Text>
      </View>
    );
  }

  if (!produto) return <ActivityIndicator style={styles.container} />;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text>{produto.description}</Text>
      <Text>R$ {produto.price}</Text>

      <Text style={styles.subtitulo}>Avaliações</Text>
      {avaliacoes.length === 0 && <Text>Nenhuma avaliação ainda.</Text>}
      {avaliacoes.map((a) => (
        <Text key={a.id}>{'★'.repeat(a.nota)} {a.comentario}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 4 },
});